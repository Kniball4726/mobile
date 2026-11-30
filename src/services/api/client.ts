import { getStoredCompanyId } from '../../utils/tenant-events';

export function resolveApiBaseUrl(): string {
  const env = (
    import.meta as unknown as { env?: Record<string, string | undefined> }
  ).env;
  if (env?.VITE_API_URL && env.VITE_API_URL.trim().length > 0) {
    const raw = env.VITE_API_URL.trim().replace(/\/+$/, '');
    return raw.endsWith('/api/v1') ? raw : `${raw}/api/v1`;
  }
  // Si se ejecuta en navegador (misma instancia que el backend), usar origen relativo actual
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/api/v1`;
  }
  return 'https://justimobileapi.onrender.com/api/v1';
}

export const API_BASE_URL = resolveApiBaseUrl();
const DEFAULT_TIMEOUT_MS = 20_000;

export interface AuthSessionBridge {
  getRefreshCredentials: () => { userId: string; refreshToken: string } | null;
  onTokensRefreshed: (tokens: { accessToken: string; refreshToken: string }) => void;
  onSessionExpired: () => void;
}

let sessionBridge: AuthSessionBridge | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function configureAuthSessionBridge(bridge: AuthSessionBridge | null): void {
  sessionBridge = bridge;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<Response> {
  if (init.signal) {
    return fetch(url, init);
  }
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Tiempo de espera agotado al comunicarse con el servidor (timeout).');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function attemptTokenRefresh(): Promise<string | null> {
  if (!sessionBridge) return null;
  const creds = sessionBridge.getRefreshCredentials();
  if (!creds?.userId || !creds?.refreshToken) return null;

  if (refreshInFlight) {
    return refreshInFlight;
  }

  refreshInFlight = (async () => {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE_URL}/auth/refresh`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(creds),
        },
        12_000,
      );
      if (!res.ok) {
        sessionBridge?.onSessionExpired();
        return null;
      }
      const tokens = (await res.json()) as {
        accessToken: string;
        refreshToken: string;
      };
      if (!tokens?.accessToken || !tokens?.refreshToken) {
        sessionBridge?.onSessionExpired();
        return null;
      }
      sessionBridge?.onTokensRefreshed(tokens);
      return tokens.accessToken;
    } catch {
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

export async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
  _isRetryAfterRefresh = false,
): Promise<T> {
  const headers: Record<string, string> = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    const activeCompanyId = getStoredCompanyId();
    if (activeCompanyId && !headers['X-Company-Id']) {
      headers['X-Company-Id'] = activeCompanyId;
    }
  }

  const res = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  // Rotación transparente de Access Token ante 401 (evita cortes a mitad de turno de 8h)
  if (
    res.status === 401 &&
    token &&
    !_isRetryAfterRefresh &&
    !path.startsWith('/auth/login') &&
    !path.startsWith('/auth/refresh') &&
    !path.startsWith('/auth/logout')
  ) {
    const newAccessToken = await attemptTokenRefresh();
    if (newAccessToken) {
      return request<T>(path, options, newAccessToken, true);
    }
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const errMessage =
      data?.error?.message ||
      data?.message ||
      `Error HTTP ${res.status} al comunicarse con el servidor`;
    const error = new Error(errMessage) as Error & {
      status?: number;
      code?: string;
      details?: Record<string, any>;
    };
    error.status = res.status;
    error.code = data?.error?.code || data?.code;
    error.details = data?.error?.details || data?.details;
    throw error;
  }

  return data as T;
}
