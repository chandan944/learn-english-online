import { Image } from 'expo-image';
import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import { loadJson, saveJson } from './adapters';

export const CDN_BASE_URL = (
  process.env.EXPO_PUBLIC_CDN_URL ||
  'https://learn-english-online-assets.learn-english-online.workers.dev'
)
  .trim()
  .replace(/\/+$/, '');

const OFFLINE_PACKS_KEY = 'leo.offlinePacks.v1';

export type OfflinePackMap = Record<string, { count: number; savedAt: number }>;

const normalizeRelPath = (relPath: string): string =>
  relPath.trim().replace(/^\/+/, '');

export const cdnUrl = (relPath: string): string =>
  `${CDN_BASE_URL}/${normalizeRelPath(relPath)}`;

const toCacheFileName = (relPath: string): string =>
  normalizeRelPath(relPath).replace(/[^a-zA-Z0-9._-]/g, '__');

const getCacheDirectory = (): Directory =>
  new Directory(Paths.document, 'media-cache');

const getCachedFile = (relPath: string): File =>
  new File(getCacheDirectory(), toCacheFileName(relPath));

/**
 * Returns local file:// URI synchronously if saved offline on device,
 * otherwise returns the immutable Cloudflare CDN URL.
 */
export function resolveMediaUri(relPath?: string | null): string | null {
  if (!relPath) return null;
  const clean = normalizeRelPath(relPath);
  if (!clean) return null;

  if (Platform.OS !== 'web') {
    try {
      const f = getCachedFile(clean);
      if (f.exists) {
        return f.uri;
      }
    } catch {
      // Fall back to CDN URI cleanly if document directory isn't readable
    }
  }
  return cdnUrl(clean);
}

/** Prefetch a small list of CDN WebPs into expo-image's native disk cache. */
export async function prefetchMediaPaths(relPaths: (string | null | undefined)[]): Promise<void> {
  const urls = Array.from(
    new Set(
      relPaths
        .filter((p): p is string => Boolean(p && p.trim()))
        .map((p) => cdnUrl(p))
    )
  ).slice(0, 60);
  if (urls.length === 0) return;
  try {
    await Image.prefetch(urls, 'disk');
  } catch {
    // Non-fatal offline prefetch miss
  }
}

export function loadOfflinePacks(): Promise<OfflinePackMap> {
  return loadJson<OfflinePackMap>(OFFLINE_PACKS_KEY, {});
}

/**
 * Download an entire list of asset paths cleanly to permanent on-device storage
 * in concurrency-bounded batches so users can study Vocabs & Kids packs offline.
 */
export async function downloadOfflinePack(
  packId: string,
  relPaths: (string | null | undefined)[],
  onProgress?: (done: number, total: number) => void
): Promise<{ ok: number; total: number }> {
  const uniquePaths = Array.from(
    new Set(
      relPaths
        .filter((p): p is string => Boolean(p && p.trim()))
        .map(normalizeRelPath)
    )
  );
  const total = uniquePaths.length;
  if (total === 0) {
    onProgress?.(0, 0);
    return { ok: 0, total: 0 };
  }

  if (Platform.OS === 'web') {
    await prefetchMediaPaths(uniquePaths);
    const prev = await loadOfflinePacks();
    await saveJson(OFFLINE_PACKS_KEY, {
      ...prev,
      [packId]: { count: total, savedAt: Date.now() },
    });
    onProgress?.(total, total);
    return { ok: total, total };
  }

  const cacheDir = getCacheDirectory();
  if (!cacheDir.exists) {
    cacheDir.create({ intermediates: true, idempotent: true });
  }

  let done = 0;
  let ok = 0;
  const BATCH = 6;
  for (let i = 0; i < uniquePaths.length; i += BATCH) {
    const chunk = uniquePaths.slice(i, i + BATCH);
    await Promise.all(
      chunk.map(async (rel) => {
        try {
          const dest = getCachedFile(rel);
          if (!dest.exists) {
            await File.downloadFileAsync(cdnUrl(rel), dest, { idempotent: true });
          }
          ok += 1;
        } catch {
          // Skip individual asset errors without aborting remaining pack files
        } finally {
          done += 1;
          onProgress?.(done, total);
        }
      })
    );
  }

  if (ok > 0) {
    const prev = await loadOfflinePacks();
    await saveJson(OFFLINE_PACKS_KEY, {
      ...prev,
      [packId]: { count: ok, savedAt: Date.now() },
    });
  }
  return { ok, total };
}
