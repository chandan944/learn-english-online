import { ENV } from '../../core/config/env';

export interface ApiClientOptions {
  baseUrl?: string;
  timeoutMs?: number;
  getAuthToken?: () => Promise<string | null>;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly isTimeout = false
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Zero-dependency REST client tailored for Spring Boot on Render free tier.
 * Never block app startup on this client: use local cache + Firestore first,
 * and call `wakeUp()` asynchronously when entering protected social actions.
 */
export const createSpringClient = (options: ApiClientOptions = {}) => {
  const baseUrl = (options.baseUrl ?? ENV.springApiBaseUrl).replace(/\/$/, '');
  const timeoutMs = options.timeoutMs ?? ENV.springTimeoutMs;

  const request = async <T>(
    path: string,
    init: RequestInit = {}
  ): Promise<T> => {
    if (!baseUrl) {
      throw new ApiError('Spring Boot API URL is not configured yet.', 0);
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);

    try {
      const token = options.getAuthToken ? await options.getAuthToken() : null;
      const headers = new Headers(init.headers);
      if (init.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }

      const response = await fetch(`${baseUrl}${path}`, {
        ...init,
        headers,
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new ApiError(`Request failed (${response.status})`, response.status);
      }

      if (response.status === 204) {
        return undefined as T;
      }

      return (await response.json()) as T;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new ApiError('Server is waking up. Please try again shortly.', 504, true);
      }
      if (error instanceof ApiError) throw error;
      throw new ApiError('Unable to reach server right now.', 0);
    } finally {
      window.clearTimeout(timer);
    }
  };

  return {
    isConfigured: () => Boolean(baseUrl),
    /** Silent non-blocking ping to warm up a sleeping Render free-tier dyno. */
    wakeUp: () => {
      if (!baseUrl) return;
      fetch(`${baseUrl}/actuator/health`, { method: 'GET', keepalive: true }).catch(() => {
        // intentionally swallow cold-start ping failures
      });
    },
    get: <T>(path: string) => request<T>(path, { method: 'GET' }),
    post: <T>(path: string, body?: unknown) =>
      request<T>(path, {
        method: 'POST',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    patch: <T>(path: string, body?: unknown) =>
      request<T>(path, {
        method: 'PATCH',
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
    delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  };
};
