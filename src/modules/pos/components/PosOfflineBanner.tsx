import React from 'react';
import { AlertTriangle, RefreshCw, Trash2, WifiOff } from 'lucide-react';
import { OfflineSaleItem } from '../../../services/offline/offline-sync.service';
import { formatPesos } from '../../../utils/formatters';

interface PosOfflineBannerProps {
  isOnline: boolean;
  pendingCount: number;
  queueItems?: OfflineSaleItem[];
  isSyncing: boolean;
  syncStatusMessage: string | null;
  onSyncNow: () => void;
  onRemoveQueueItem?: (id: string) => void;
}

export const PosOfflineBanner: React.FC<PosOfflineBannerProps> = ({
  isOnline,
  pendingCount,
  queueItems = [],
  isSyncing,
  syncStatusMessage,
  onSyncNow,
  onRemoveQueueItem,
}) => {
  if (!syncStatusMessage && isOnline && pendingCount === 0) {
    return null;
  }

  const failedItems = queueItems.filter((item) => item.status === 'FAILED');

  return (
    <>
      {syncStatusMessage && (
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="justi-alert-success flex items-center justify-between text-xs"
        >
          <span>{syncStatusMessage}</span>
        </div>
      )}

      {(!isOnline || pendingCount > 0) && (
        <div className="p-2.5 rounded border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-xs flex flex-col gap-2 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <WifiOff
                aria-hidden="true"
                className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 animate-pulse motion-reduce:animate-none"
              />
              <span aria-live="polite" aria-atomic="true">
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
                    pendientes de enviar a la nube
                    {failedItems.length > 0
                      ? ` (${failedItems.length} con error de validación)`
                      : ''}
                    .
                  </>
                )}
              </span>
            </div>
            {isOnline && pendingCount > 0 && (
              <button
                type="button"
                disabled={isSyncing}
                aria-busy={isSyncing}
                onClick={onSyncNow}
                className="px-3 py-1 rounded bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition active:scale-95 motion-reduce:transition-none motion-reduce:active:transform-none disabled:opacity-50 shrink-0"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin motion-reduce:animate-none' : ''}`}
                />
                <span aria-live="polite">
                  {isSyncing ? 'Sincronizando…' : `Reintentar (${pendingCount})`}
                </span>
              </button>
            )}
          </div>

          {failedItems.length > 0 && (
            <div className="space-y-1.5 border-t border-amber-300/70 dark:border-amber-800 pt-2">
              {failedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 rounded bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 px-2.5 py-1.5 text-[11px] text-red-900 dark:text-red-200"
                >
                  <div className="flex items-start gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">{item.summary.receiptNumber}</span>{' '}
                      <span>· {formatPesos(item.summary.totalPesos)} · </span>
                      <span className="text-red-700 dark:text-red-300 font-semibold">
                        {item.error || 'Error al sincronizar con el servidor'}
                      </span>
                    </div>
                  </div>
                  {onRemoveQueueItem && (
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            `¿Descartar la venta offline "${item.summary.receiptNumber}" con error?`,
                          )
                        ) {
                          onRemoveQueueItem(item.id);
                        }
                      }}
                      className="inline-flex items-center gap-1 self-end sm:self-center rounded border border-red-300 dark:border-red-700 px-2 py-0.5 font-semibold text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 shrink-0"
                    >
                      <Trash2 className="h-3 w-3" />
                      Descartar
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};
