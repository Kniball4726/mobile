import { useState, useCallback, useEffect, useRef } from 'react';
import { AuthApi } from '../services/api/auth.api';
import { configureAuthSessionBridge } from '../services/api/client';
import { idbSet } from '../services/offline/indexed-db.store';
import { ActiveScreen, LoginResponse } from '../types/domain.types';

const SESSION_STORAGE_KEY = 'justi_pos_session_v1';
const CATALOG_CACHE_KEY = 'justi_pos_catalog_cache_v1';
const LOGOUT_CLEAR_KEYS = [
  SESSION_STORAGE_KEY,
  CATALOG_CACHE_KEY,
  'justi_offline_customers_cache',
  'justi_pos_registers_v1',
  'justi_master_active_company',
  'justi_branding_cache',
];

export function useAuthSession(onNavigateScreen: (screen: ActiveScreen) => void) {
  const [session, setSession] = useState<LoginResponse | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as LoginResponse) : null;
    } catch {
      return null;
    }
  });

  const sessionRef = useRef<LoginResponse | null>(session);
  sessionRef.current = session;

  const persistSession = useCallback((next: LoginResponse | null) => {
    setSession(next);
    try {
      if (next) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(next));
      } else {
        for (const key of LOGOUT_CLEAR_KEYS) {
          localStorage.removeItem(key);
        }
        void idbSet(CATALOG_CACHE_KEY, null);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleLoginSuccess = useCallback(
    (newSession: LoginResponse) => {
      if (newSession.user.role !== 'MASTER') {
        try {
          localStorage.removeItem('justi_master_active_company');
        } catch {
          // ignore storage errors
        }
      }
      persistSession(newSession);
      onNavigateScreen(
        newSession.user.role === 'CRM' ? 'CLIENTES' : 'BIENVENIDO',
      );
    },
    [onNavigateScreen, persistSession],
  );

  const handleLogout = useCallback(() => {
    const activeToken = sessionRef.current?.accessToken;
    if (activeToken) {
      // Revoca el refreshTokenHash en MongoDB (best-effort sin bloquear la UI)
      void AuthApi.logout(activeToken).catch(() => undefined);
    }
    persistSession(null);
    onNavigateScreen('BIENVENIDO');
  }, [onNavigateScreen, persistSession]);

  // Conecta el puente de auto-refresh 401 con el cliente HTTP global
  useEffect(() => {
    configureAuthSessionBridge({
      getRefreshCredentials: () => {
        const cur = sessionRef.current;
        if (!cur?.user?.id || !cur.refreshToken) return null;
        return { userId: cur.user.id, refreshToken: cur.refreshToken };
      },
      onTokensRefreshed: (tokens) => {
        const cur = sessionRef.current;
        if (!cur) return;
        const updated: LoginResponse = {
          ...cur,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        };
        persistSession(updated);
      },
      onSessionExpired: () => {
        persistSession(null);
        onNavigateScreen('BIENVENIDO');
      },
    });
    return () => configureAuthSessionBridge(null);
  }, [onNavigateScreen, persistSession]);

  const handleTokensUpdated = useCallback(
    (tokens: { accessToken: string; refreshToken: string }) => {
      const cur = sessionRef.current;
      if (!cur) return;
      persistSession({
        ...cur,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      });
    },
    [persistSession],
  );

  return { session, handleLoginSuccess, handleLogout, handleTokensUpdated };
}
