import React from 'react';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { UserProfile } from '../../types/domain.types';

interface NetworkStatusBadgeProps {
  user: UserProfile;
  isMaster: boolean;
  isOnline: boolean;
  pendingCount: number;
  isSyncing: boolean;
  token?: string;
  onSyncNow: (token: string) => void;
}

export const NetworkStatusBadge: React.FC<NetworkStatusBadgeProps> = ({
  user,
  isMaster,
  isOnline,
  pendingCount,
  isSyncing,
  token,
  onSyncNow,
}) => {
  const statusPrefix = isMaster ? 'PLATAFORMA' : user.branch || 'LOCALES';

  return (
    <>
      {pendingCount > 0 && (
        <button
          type="button"
          onClick={() => token && onSyncNow(token)}
          disabled={isSyncing || !isOnline}
          aria-label={
            isOnline
              ? `Sincronizar ${pendingCount} ${
                  pendingCount === 1 ? 'venta pendiente' : 'ventas pendientes'
                }`
              : `${pendingCount} ventas pendientes sin conexión`
          }
          title={
            isOnline
              ? `Sincronizar ${pendingCount} venta(s) offline con la nube`
              : `${pendingCount} venta(s) guardadas offline en el dispositivo (sin conexión)`
          }
          className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold shadow-sm transition active:scale-95 ${
            isOnline
              ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 animate-pulse cursor-pointer'
              : 'bg-amber-200/90 text-amber-950 cursor-default'
          }`}
        >
          <RefreshCw className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} />
          <span className="sr-only sm:not-sr-only">
            {pendingCount} {pendingCount === 1 ? 'pendiente' : 'pendientes'}
          </span>
        </button>
      )}

      <span
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs font-semibold sm:px-2 ${
          isOnline
            ? 'bg-emerald-100/90 text-emerald-900'
            : 'bg-amber-100 text-amber-900 animate-pulse'
        }`}
      >
        {isOnline ? (
          <Wifi aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
        ) : (
          <WifiOff aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-amber-700" />
        )}
        <span className="hidden sm:inline">
          {`${statusPrefix} · ${isOnline ? 'En línea' : 'Sin conexión'}`}
        </span>
        <span className="sr-only sm:hidden">
          {isOnline ? 'En línea' : 'Sin conexión'}
        </span>
      </span>
    </>
  );
};
