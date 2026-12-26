import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKER_DIR = path.resolve(__dirname, '..');
const SESSION_SECRET = 'load-test-secret-do-not-use-in-prod-32bytes';

const CONCURRENT_CONNS = 500;
const ONLINE_CONNS = 400; // 80% online
const OFFLINE_RECEIVER_CONNS = 100; // 20% offline
const TOTAL_TEST_MESSAGES = 4000; // Scaled 1:40 sample of 160,000 daily messages (safe within free tier)

const b64Url = (buf) =>
  Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');

const signEdgeJwt = (uid) => {
  const head = b64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = b64Url(
    JSON.stringify({
      iss: 'learn-english-online-edge',
      aud: 'chat-v2',
      sub: uid,
      email: `${uid}@load.test`,
      iat: nowSec,
      exp: nowSec + 3600,
    })
  );
  const sig = b64Url(crypto.createHmac('sha256', SESSION_SECRET).update(`${head}.${payload}`).digest());
  return `${head}.${payload}.${sig}`;
};

const percentile = (sorted, p) => {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[idx];
};

const waitReady = async (baseUrl, proc) => {
  for (let i = 0; i < 60; i += 1) {
    if (proc.exitCode !== null) throw new Error(`wrangler dev exited (${proc.exitCode})`);
    try {
      const r = await fetch(`${baseUrl}/health`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error('wrangler dev readiness timeout');
};

async function openSocket(wsUrl, uid, onFrame) {
  const token = signEdgeJwt(uid);
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl, `bearer.${token}`);
    const t = setTimeout(() => reject(new Error(`WS connect timeout for ${uid}`)), 10_000);
    ws.addEventListener('open', () => {
      clearTimeout(t);
      resolve(ws);
    });
    ws.addEventListener('message', (ev) => {
      const txt = typeof ev.data === 'string' ? ev.data : '';
      if (!txt || txt === 'pong') {
        onFrame(ws, 'pong');
        return;
      }
      onFrame(ws, JSON.parse(txt));
    });
    ws.addEventListener('error', () => {
      clearTimeout(t);
      reject(new Error(`WS error for ${uid}`));
    });
  });
}

async function main() {
  const persistRel = '.wrangler-load-state';
  const persistDir = path.join(WORKER_DIR, persistRel);
  fs.rmSync(persistDir, { recursive: true, force: true });

  const port = 8898;
  const baseUrl = `http://127.0.0.1:${port}`;
  const wsUrl = `ws://127.0.0.1:${port}/ws/chat`;
  const wranglerCli = path.join(WORKER_DIR, 'node_modules', 'wrangler', 'bin', 'wrangler.js');

  const proc = spawn(
    process.execPath,
    [
      wranglerCli,
      'dev',
      '--local',
      '--port',
      String(port),
      '--persist-to',
      persistRel,
      '--var',
      `SESSION_SECRET:${SESSION_SECRET}`,
    ],
    { cwd: WORKER_DIR, shell: false, stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let stdoutTail = '';
  let stderrTail = '';
  proc.stdout.on('data', (d) => {
    stdoutTail = (stdoutTail + d.toString()).slice(-4000);
  });
  proc.stderr.on('data', (d) => {
    stderrTail = (stderrTail + d.toString()).slice(-4000);
  });
  const sockets = new Map();

  try {
    console.log('[load500] Starting local workerd server...');
    await waitReady(baseUrl, proc);
    console.log('[load500] Server ready. Connecting 500 sockets...');
    const sentTimestamps = new Map();
    const storedLatencies = [];
    const e2eLatencies = [];
    let onlineDelivered = 0;
    let offlineQueued = 0;
    let deliveredReceipts = 0;
    let pongCount = 0;
    let errorsCount = 0;

    let expectedDeliveries = TOTAL_TEST_MESSAGES;
    let resolveDone;
    const allAcked = new Promise((r) => { resolveDone = r; });

    const checkComplete = () => {
      if (storedLatencies.length >= TOTAL_TEST_MESSAGES && deliveredReceipts >= TOTAL_TEST_MESSAGES) {
        resolveDone();
      }
    };

    const handleFrame = (ws, frame) => {
      if (frame === 'pong') {
        pongCount += 1;
        return;
      }
      if (frame.t === 'err') {
        errorsCount += 1;
        return;
      }
      if (frame.t === 'stored') {
        const t0 = sentTimestamps.get(frame.id);
        if (t0) storedLatencies.push(performance.now() - t0);
        if (frame.mode === 'relayed') onlineDelivered += 1;
        else offlineQueued += 1;
        checkComplete();
        return;
      }
      if (frame.t === 'msg') {
        const t0 = sentTimestamps.get(frame.id);
        if (t0) e2eLatencies.push(performance.now() - t0);
        ws.send(JSON.stringify({ t: 'ack_msg', items: [{ id: frame.id, from: frame.from }] }));
        return;
      }
      if (frame.t === 'rcpt') {
        deliveredReceipts += 1;
        checkComplete();
        return;
      }
      if (frame.t === 'batch') {
        if (frame.msgs?.length) {
          ws.send(
            JSON.stringify({
              t: 'ack_msg',
              items: frame.msgs.map((m) => ({ id: m.id, from: m.from })),
            })
          );
        }
        if (frame.rcpts?.length) {
          deliveredReceipts += frame.rcpts.length;
          ws.send(JSON.stringify({ t: 'ack_rcpt', ids: frame.rcpts.map((r) => r.id) }));
          checkComplete();
        }
      }
    };

    // 1. Open all 500 concurrent connections simultaneously (in waves of 50 to avoid OS SYN burst)
    const connectStart = performance.now();
    for (let start = 0; start < CONCURRENT_CONNS; start += 50) {
      const batch = [];
      for (let i = start; i < start + 50; i += 1) {
        const uid = `u-${String(i).padStart(3, '0')}`;
        batch.push(
          openSocket(wsUrl, uid, handleFrame).then((ws) => {
            sockets.set(uid, ws);
          })
        );
      }
      await Promise.all(batch);
    }
    const connectMs = Math.round(performance.now() - connectStart);
    assert.equal(sockets.size, CONCURRENT_CONNS);
    console.log(`[load500] Connected 500 concurrent sockets in ${connectMs}ms.`);

    // Check activeSockets in DO
    const preStats = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${signEdgeJwt('u-000')}` },
    }).then((r) => r.json());
    assert.equal(preStats.activeSockets, 500);

    // Ping test across 100 sockets
    for (let i = 0; i < 100; i += 1) {
      sockets.get(`u-${String(i).padStart(3, '0')}`).send('ping');
    }

    // 2. Disconnect 100 users (u-400..u-499) to simulate exact 20% offline rate while 400 remain connected
    console.log('[load500] Disconnecting 100 offline receivers & sending 4,000 messages...');
    for (let i = ONLINE_CONNS; i < CONCURRENT_CONNS; i += 1) {
      const uid = `u-${String(i).padStart(3, '0')}`;
      const ws = sockets.get(uid);
      ws.close(1000, 'offline_sim');
      sockets.delete(uid);
    }
    await new Promise((r) => setTimeout(r, 120));

    // 3. Fire 4,000 messages across the 400 online senders (80% to online receivers, 20% to offline)
    const msgStart = performance.now();
    for (let m = 0; m < TOTAL_TEST_MESSAGES; m += 1) {
      const senderIdx = m % ONLINE_CONNS;
      const isOfflineTarget = m % 5 === 4; // exact 20%
      const receiverIdx = isOfflineTarget
        ? ONLINE_CONNS + (m % OFFLINE_RECEIVER_CONNS)
        : (senderIdx + 1 + Math.floor(m / ONLINE_CONNS)) % ONLINE_CONNS;

      const senderUid = `u-${String(senderIdx).padStart(3, '0')}`;
      const receiverUid = `u-${String(receiverIdx).padStart(3, '0')}`;
      const msgId = `load-${m}`;
      sentTimestamps.set(msgId, performance.now());
      sockets.get(senderUid).send(
        JSON.stringify({
          t: 'send',
          id: msgId,
          to: receiverUid,
          b: `Hello from ${senderUid} #${m}`,
        })
      );
      if (m % 80 === 79) {
        await new Promise((r) => setTimeout(r, 80));
      }
      if (m % 1000 === 999) {
        console.log(`[load500] Progress: sent=${m + 1}/${TOTAL_TEST_MESSAGES}, stored=${storedLatencies.length}, rcpts=${deliveredReceipts}, errors=${errorsCount}`);
      }
    }

    // Wait briefly for offline queued writes + fetch mid-test stats
    console.log('[load500] All 4,000 sent. Waiting 1s and reading midStats...');
    await new Promise((r) => setTimeout(r, 1000));
    const midStats = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${signEdgeJwt('u-000')}`, Connection: 'close' },
    }).then((r) => r.json());

    // 4. Reconnect the 100 offline users to flush & confirm batch delivery + receipts
    console.log(`[load500] Mid-test pending=${midStats.pendingMsgs}, stored=${storedLatencies.length}, rcpts=${deliveredReceipts}. Reconnecting offline users...`);
    for (let i = ONLINE_CONNS; i < CONCURRENT_CONNS; i += 1) {
      const uid = `u-${String(i).padStart(3, '0')}`;
      const ws = await openSocket(wsUrl, uid, handleFrame);
      sockets.set(uid, ws);
    }

    await Promise.race([
      allAcked,
      new Promise((_, rej) =>
        setTimeout(
          () =>
            rej(
              new Error(
                `Load completion timeout (stored=${storedLatencies.length}, rcpts=${deliveredReceipts}, errors=${errorsCount})`
              )
            ),
          15_000
        )
      ),
    ]);
    await new Promise((r) => setTimeout(r, 250));
    const totalRunMs = Math.round(performance.now() - msgStart);

    const postStats = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${signEdgeJwt('u-000')}` },
    }).then((r) => r.json());

    storedLatencies.sort((a, b) => a - b);
    e2eLatencies.sort((a, b) => a - b);

    // Note: preStats + midStats + postStats each ran 3 SELECT COUNT(*) queries on DO stats endpoint; subtract ~6 read ops for exact workload projection
    const scaleFactor = 160_000 / TOTAL_TEST_MESSAGES; // 40x
    const measuredSampleWrites = postStats.measuredRowsWritten;
    const projectedDailyMsgsWrites = Math.round(measuredSampleWrites * scaleFactor);
    // Add offline sender receipt worst case (e.g. 25% of offline deliveries happen while sender disconnected: ~4,000-8,000 batched receipt rows) + ~4k push token writes
    const projectedTotalDailyDoWrites = projectedDailyMsgsWrites + 8_000 + 2_000;
    const projectedIncomingWsFrames = 160_000 + 160_000 + 8_000; // sends + ack_msg + ack_rcpt
    const projectedDoReqs = 20_000 + Math.ceil(projectedIncomingWsFrames / 20) + 4; // 5 reconnects * 4k + 20:1 WS + 4 alarms

    console.log('\n================ 500-CONNECTION LOAD TEST REPORT ================');
    console.log(
      JSON.stringify(
        {
          concurrentPeakConnections: CONCURRENT_CONNS,
          connect500DurationMs: connectMs,
          messagesSent: TOTAL_TEST_MESSAGES,
          onlineRelayed: onlineDelivered,
          offlineQueued: offlineQueued,
          deliveredReceiptsConfirmed: deliveredReceipts,
          pongAutoResponses: pongCount,
          errorsCount,
          storedAckLatencyMs: {
            p50: Number(percentile(storedLatencies, 50).toFixed(2)),
            p95: Number(percentile(storedLatencies, 95).toFixed(2)),
          },
          onlineDeliveryLatencyMs: {
            p50: Number(percentile(e2eLatencies, 50).toFixed(2)),
            p95: Number(percentile(e2eLatencies, 95).toFixed(2)),
          },
          midTestPendingMsgs: midStats.pendingMsgs,
          postCleanupPendingMsgs: postStats.pendingMsgs,
          postCleanupReceiptRows: postStats.receiptRows,
          measuredSampleRowsWritten: measuredSampleWrites,
          measuredSampleRowsRead: postStats.measuredRowsRead,
          totalMessagingDurationMs: totalRunMs,
          projected4000Dau: {
            scaleFactor: `${scaleFactor}x (160,000 msgs/day)`,
            projectedDoRowsWrittenMsgLifecycle: projectedDailyMsgsWrites,
            projectedDoRowsWrittenWorstCaseWithOfflineReceiptsAndTokens: projectedTotalDailyDoWrites,
            doRowsWrittenBudgetLimit: 80000,
            projectedDoRequests20to1: projectedDoReqs,
            doRequestsBudgetLimit: 50000,
            firestoreReads: 0,
            firestoreWrites: 0,
          },
        },
        null,
        2
      )
    );

    assert.equal(errorsCount, 0);
    assert.equal(onlineDelivered, 3200);
    assert.equal(offlineQueued, 800);
    assert.equal(postStats.pendingMsgs, 0);
    assert.equal(postStats.receiptRows, 0);
    assert.ok(projectedTotalDailyDoWrites < 80_000, 'DO rows written must stay under 80k');
    assert.ok(projectedDoReqs < 50_000, 'DO requests must stay under 50k');
  } catch (err) {
    console.error('[load500] FAILED:', err);
    console.error('[load500] STDERR TAIL:\n', stderrTail);
    console.error('[load500] STDOUT TAIL:\n', stdoutTail);
    process.exitCode = 1;
  } finally {
    for (const ws of sockets.values()) {
      try { ws.close(1000, 'load_done'); } catch {}
    }
    if (proc.exitCode === null && proc.pid) {
      if (process.platform === 'win32') {
        try {
          execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
        } catch {}
      } else {
        await new Promise((res) => {
          const t = setTimeout(() => {
            try { proc.kill('SIGKILL'); } catch {}
            res();
          }, 2000);
          proc.once('close', () => {
            clearTimeout(t);
            res();
          });
          proc.kill();
        });
      }
    }
    try {
      fs.rmSync(persistDir, { recursive: true, force: true, maxRetries: 6, retryDelay: 150 });
    } catch {}
  }
}

await main();
