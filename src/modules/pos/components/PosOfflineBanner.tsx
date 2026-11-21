import React from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';

interface PosOfflineBannerProps {
  isOnline: boolean;
  pendingCount: number;
  isSyncing: boolean;
  syncStatusMessage: string | null;
  onSyncNow: () => void;
}

export const PosOfflineBanner: React.FC<PosOfflineBannerProps> = ({
  isOnline,
  pendingCount,
  isSyncing,
  syncStatusMessage,
  onSyncNow,
}) => {
  if (!syncStatusMessage && isOnline && pendingCount === 0) {
    return null;
  }

  return (
    <>
      {syncStatusMessage && (
        <div className="justi-alert-success flex items-center justify-between text-xs">
          <span>{syncStatusMessage}</span>
        </div>
      )}

      {(!isOnline || pendingCount > 0) && (
        <div className="p-2.5 rounded border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-2">
            <WifiOff className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 animate-pulse" />
            <span>
              {!isOnline ? (
                <>
                  <strong className="font-bold text-amber-800 dark:text-amber-300">
                    Modo Offline Activo:
                  </strong>{' '}
                  Operando con catálogo local en caché. Las ventas se guardan con folio
                  provisional y se sincronizarán al recuperar la red.
                </>
              ) : (
                <>
                  <strong className="font-bold text-amber-800 dark:text-amber-300">
                    Conexión Restablecida:
                  </strong>{' '}
                  Hay <strong>{pendingCount}</strong> venta(s) guardada(s) localmente
                  pendientes de enviar a la nube.
                </>
              )}
            </span>
          </div>
          {isOnline && pendingCount > 0 && (
            <button
              type="button"
              disabled={isSyncing}
              onClick={onSyncNow}
              className="px-3 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition active:scale-95 disabled:opacity-50 shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>
                {isSyncing ? 'Sincronizando...' : `Sincronizar (${pendingCount})`}
              </span>
            </button>
          )}
        </div>
      )}
    </>
  );
};
