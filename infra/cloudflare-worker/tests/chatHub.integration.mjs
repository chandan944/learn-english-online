import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKER_DIR = path.resolve(__dirname, '..');
const SESSION_SECRET = 'test-edge-secret-do-not-use-in-prod-32bytes';
const FIREBASE_PROJECT_ID = 'learn-english-online-c409f';

const b64Url = (buf) =>
  Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');

const signRs256Jwt = (privateKey, kid, payloadObj) => {
  const head = b64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid }));
  const payload = b64Url(JSON.stringify(payloadObj));
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${head}.${payload}`);
  const sig = b64Url(signer.sign(privateKey));
  return `${head}.${payload}.${sig}`;
};

const signHs256Jwt = (secret, payloadObj) => {
  const head = b64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = b64Url(JSON.stringify(payloadObj));
  const sig = b64Url(crypto.createHmac('sha256', secret).update(`${head}.${payload}`).digest());
  return `${head}.${payload}.${sig}`;
};

const connectWs = (url, token) =>
  new Promise((resolve, reject) => {
    const queue = [];
    const waiters = [];
    const proto = token ? `bearer.${token}` : undefined;
    const ws = proto ? new WebSocket(url, proto) : new WebSocket(url);

    ws.addEventListener('message', (ev) => {
      const str = typeof ev.data === 'string' ? ev.data : '';
      const parsed = str === 'pong' ? 'pong' : JSON.parse(str);
      if (waiters.length > 0) {
        const w = waiters.shift();
        w.resolve(parsed);
      } else {
        queue.push(parsed);
      }
    });

    ws.addEventListener('open', () => {
      resolve({
        ws,
        sendJson: (obj) => ws.send(JSON.stringify(obj)),
        sendRaw: (txt) => ws.send(txt),
        nextMsg: (timeoutMs = 5000) => {
          if (queue.length > 0) return Promise.resolve(queue.shift());
          return new Promise((res, rej) => {
            const t = setTimeout(() => rej(new Error(`Timeout waiting WS frame after ${timeoutMs}ms`)), timeoutMs);
            waiters.push({
              resolve: (v) => {
                clearTimeout(t);
                res(v);
              },
            });
          });
        },
        close: () =>
          new Promise((res) => {
            if (ws.readyState === WebSocket.CLOSED) return res();
            ws.addEventListener('close', () => res(), { once: true });
            ws.close(1000, 'done');
          }),
      });
    });

    ws.addEventListener('error', (err) => {
      reject(new Error(`WebSocket failed: ${err?.message || 'error'}`));
    });
  });

const startMockJwksServer = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const jwk = publicKey.export({ format: 'jwk' });
  const kid = 'test-key-1';
  const jwksPayload = JSON.stringify({ keys: [{ ...jwk, kid, alg: 'RS256', use: 'sig' }] });

  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(jwksPayload);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({
        url: `http://127.0.0.1:${addr.port}/jwks`,
        kid,
        privateKey,
        close: () => new Promise((r) => server.close(r)),
      });
    });
  });
};

const waitForServerReady = async (baseUrl, proc) => {
  for (let i = 0; i < 60; i += 1) {
    if (proc.exitCode !== null) {
      throw new Error(`wrangler dev exited early with code ${proc.exitCode}`);
    }
    try {
      const res = await fetch(`${baseUrl}/health`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error('wrangler dev did not become ready in time');
};

async function runTests() {
  const jwks = await startMockJwksServer();
  const persistRel = '.wrangler-test-state';
  const persistDir = path.join(WORKER_DIR, persistRel);
  fs.rmSync(persistDir, { recursive: true, force: true });

  const port = 8897;
  const baseUrl = `http://127.0.0.1:${port}`;
  const wsUrl = `ws://127.0.0.1:${port}/ws/chat`;
  const wranglerCli = path.join(WORKER_DIR, 'node_modules', 'wrangler', 'bin', 'wrangler.js');

  const devProc = spawn(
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
      '--var',
      `FIREBASE_JWKS_URL:${jwks.url}`,
    ],
    {
      cwd: WORKER_DIR,
      shell: false,
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );

  let logs = '';
  devProc.stdout.on('data', (d) => { logs += d.toString(); });
  devProc.stderr.on('data', (d) => { logs += d.toString(); });

  try {
    await waitForServerReady(baseUrl, devProc);

    // 1. Health check & unauthenticated HTTP / WS rejection
    const health = await fetch(`${baseUrl}/health`).then((r) => r.json());
    assert.equal(health.ok, true);
    assert.equal(health.chatV2, true);

    const unauthHttp = await fetch(`${baseUrl}/auth/session`, { method: 'POST' });
    assert.equal(unauthHttp.status, 401);

    await assert.rejects(() => connectWs(wsUrl, null));

    const forgedEdge = signHs256Jwt('wrong-secret', {
      iss: 'learn-english-online-edge',
      aud: 'chat-v2',
      sub: 'alice',
      exp: Math.floor(Date.now() / 1000) + 3600,
    });
    await assert.rejects(() => connectWs(wsUrl, forgedEdge));

    // 2. Firebase RS256 -> Edge HS256 Session Token exchange (/auth/session)
    const nowSec = Math.floor(Date.now() / 1000);
    const makeFbToken = (uid) =>
      signRs256Jwt(jwks.privateKey, jwks.kid, {
        aud: FIREBASE_PROJECT_ID,
        iss: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
        sub: uid,
        email: `${uid}@example.com`,
        iat: nowSec,
        exp: nowSec + 3600,
      });

    const aliceExchange = await fetch(`${baseUrl}/auth/session`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${makeFbToken('alice')}` },
    }).then((r) => r.json());
    assert.equal(aliceExchange.ok, true);
    assert.equal(aliceExchange.uid, 'alice');
    assert.ok(aliceExchange.edgeToken);

    const bobExchange = await fetch(`${baseUrl}/auth/session`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${makeFbToken('bob')}` },
    }).then((r) => r.json());
    assert.equal(bobExchange.ok, true);

    // 3. Connect Alice & Bob via WebSocket Hibernation + anti-spoofing + online 0-write relay
    const aliceWs = await connectWs(wsUrl, aliceExchange.edgeToken);
    const bobWs = await connectWs(wsUrl, bobExchange.edgeToken);

    // Verify ping auto-response
    aliceWs.sendRaw('ping');
    assert.equal(await aliceWs.nextMsg(), 'pong');

    // Attempt sender spoofing inside payload
    aliceWs.sendJson({
      t: 'send',
      id: 'm-online-1',
      to: 'bob',
      from: 'evil_spoof',
      b: 'Hello Bob online!',
    });

    const bobRecv = await bobWs.nextMsg();
    assert.equal(bobRecv.t, 'msg');
    assert.equal(bobRecv.id, 'm-online-1');
    assert.equal(bobRecv.from, 'alice'); // strictly verified token uid!
    assert.equal(bobRecv.b, 'Hello Bob online!');

    const aliceStored = await aliceWs.nextMsg();
    assert.deepEqual(
      { t: aliceStored.t, id: aliceStored.id, mode: aliceStored.mode },
      { t: 'stored', id: 'm-online-1', mode: 'relayed' }
    );

    // Bob confirms online delivery -> Alice gets live delivery receipt with ZERO SQLite writes!
    bobWs.sendJson({ t: 'ack_msg', items: [{ id: 'm-online-1', from: 'alice' }] });
    const aliceRcpt = await aliceWs.nextMsg();
    assert.deepEqual(
      { t: aliceRcpt.t, id: aliceRcpt.id, st: aliceRcpt.st },
      { t: 'rcpt', id: 'm-online-1', st: 'delivered' }
    );

    const statsAfterOnline = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${aliceExchange.edgeToken}` },
    }).then((r) => r.json());
    assert.equal(statsAfterOnline.pendingMsgs, 0);
    assert.equal(statsAfterOnline.receiptRows, 0);
    assert.equal(statsAfterOnline.measuredRowsWritten, 0);

    // 4. Verify > 4 KB payload cap
    aliceWs.sendRaw(JSON.stringify({ t: 'send', id: 'big', to: 'bob', b: 'x'.repeat(4500) }));
    const bigErr = await aliceWs.nextMsg();
    assert.equal(bigErr.t, 'err');
    assert.equal(bigErr.code, 'PAYLOAD_TOO_LARGE');

    // 5. Offline queue + dedupe + receipt survival across offline sender
    await bobWs.close();
    await new Promise((r) => setTimeout(r, 80));

    aliceWs.sendJson({ t: 'send', id: 'off-1', to: 'bob', b: 'Offline message 1' });
    const ack1 = await aliceWs.nextMsg();
    assert.equal(ack1.t, 'stored');
    assert.equal(ack1.mode, 'queued');

    // Sender retries same ID off-1 (duplicate send) + sends off-2
    aliceWs.sendJson({ t: 'send', id: 'off-1', to: 'bob', b: 'Offline message 1' });
    const ack1Dup = await aliceWs.nextMsg();
    assert.equal(ack1Dup.t, 'stored');

    aliceWs.sendJson({ t: 'send', id: 'off-2', to: 'bob', b: 'Offline message 2' });
    const ack2 = await aliceWs.nextMsg();
    assert.equal(ack2.t, 'stored');

    // Check DO stats: only 2 rows pending (deduped cleanly)
    const statsOffline = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${aliceExchange.edgeToken}` },
    }).then((r) => r.json());
    assert.equal(statsOffline.pendingMsgs, 2);

    // Alice also goes offline BEFORE Bob receives off-1 & off-2!
    await aliceWs.close();
    await new Promise((r) => setTimeout(r, 80));

    // Bob reconnects -> receives batch of [off-1, off-2]
    const bobWs2 = await connectWs(wsUrl, bobExchange.edgeToken);
    const bobBatch = await bobWs2.nextMsg();
    assert.equal(bobBatch.t, 'batch');
    assert.deepEqual(
      bobBatch.msgs.map((m) => m.id),
      ['off-1', 'off-2']
    );

    // Bob confirms receipt -> pendingMsgs deleted (0) & receipts compacted into 1 row for offline Alice!
    bobWs2.sendJson({
      t: 'ack_msg',
      items: [
        { id: 'off-1', from: 'alice' },
        { id: 'off-2', from: 'alice' },
      ],
    });
    await new Promise((r) => setTimeout(r, 120));

    const statsAfterBobAck = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${bobExchange.edgeToken}` },
    }).then((r) => r.json());
    assert.equal(statsAfterBobAck.pendingMsgs, 0);
    assert.equal(statsAfterBobAck.receiptRows, 1);

    // Alice reconnects -> receives buffered receipts for off-1 & off-2, then ACKs them -> 0 rows remain!
    const aliceWs2 = await connectWs(wsUrl, aliceExchange.edgeToken);
    const aliceBatch = await aliceWs2.nextMsg();
    assert.equal(aliceBatch.t, 'batch');
    assert.deepEqual(
      aliceBatch.rcpts.map((r) => r.id),
      ['off-1', 'off-2']
    );

    aliceWs2.sendJson({ t: 'ack_rcpt', ids: ['off-1', 'off-2'] });
    await new Promise((r) => setTimeout(r, 100));

    const statsClean = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${aliceExchange.edgeToken}` },
    }).then((r) => r.json());
    assert.equal(statsClean.pendingMsgs, 0);
    assert.equal(statsClean.receiptRows, 0);

    // 6. Rate limiting & 30-day retention purge test
    await bobWs2.close();
    await new Promise((r) => setTimeout(r, 80));

    // Send 26 offline messages inside 10s window (limit 25; note previous window may have counts, test clean carol user!)
    const carolExchange = await fetch(`${baseUrl}/auth/session`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${makeFbToken('carol')}` },
    }).then((r) => r.json());
    const carolWs = await connectWs(wsUrl, carolExchange.edgeToken);

    let gotRateLimit = false;
    for (let i = 1; i <= 27; i += 1) {
      carolWs.sendJson({ t: 'send', id: `rl-${i}`, to: 'bob', b: `msg ${i}` });
      const res = await carolWs.nextMsg();
      if (res.t === 'err' && res.code === 'RATE_LIMITED') {
        gotRateLimit = true;
        break;
      }
    }
    assert.equal(gotRateLimit, true);

    // Purge with normal 30d cutoff keeps recent rows; purge with future cutoff clears all!
    const purgeNormal = await fetch(`${baseUrl}/ws/purge`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${carolExchange.edgeToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    }).then((r) => r.json());
    assert.equal(purgeNormal.deletedMsgs, 0);

    const purgeExpired = await fetch(`${baseUrl}/ws/purge`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${carolExchange.edgeToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ cutoffMs: Date.now() + 60_000 }),
    }).then((r) => r.json());
    assert.equal(purgeExpired.deletedMsgs, 25);
    assert.equal(purgeExpired.hasMore, false);

    // 6b. Push token register & delete (/push/register)
    const regRes = await fetch(`${baseUrl}/push/register`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${aliceExchange.edgeToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token: 'fcm-token-alice-123', platform: 'android' }),
    }).then((r) => r.json());
    assert.equal(regRes.ok, true);

    const statsWithPush = await fetch(`${baseUrl}/ws/stats`, {
      headers: { Authorization: `Bearer ${aliceExchange.edgeToken}` },
    }).then((r) => r.json());
    assert.equal(statsWithPush.pushTokens, 1);

    const delPushRes = await fetch(`${baseUrl}/push/register`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${aliceExchange.edgeToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token: '' }),
    }).then((r) => r.json());
    assert.equal(delPushRes.deleted, true);

    await aliceWs2.close();
    await carolWs.close();
    console.log('ALL PHASE 1 DO + WORKER INTEGRATION TESTS PASSED CLEANLY!');
  } catch (err) {
    console.error('TEST FAILURE:', err);
    console.error('WRANGLER LOGS:\n', logs);
    process.exitCode = 1;
  } finally {
    if (devProc.exitCode === null) {
      await new Promise((res) => {
        const force = setTimeout(() => {
          try { devProc.kill('SIGKILL'); } catch {}
          res();
        }, 2500);
        devProc.once('close', () => {
          clearTimeout(force);
          res();
        });
        devProc.kill();
      });
    }
    await jwks.close();
    try {
      fs.rmSync(persistDir, { recursive: true, force: true, maxRetries: 6, retryDelay: 150 });
    } catch {
      // Windows handle lag safeguard
    }
  }
}

await runTests();
