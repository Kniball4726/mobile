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
          title={
            isOnline
              ? `Sincronizar ${pendingCount} venta(s) offline con la nube`
              : `${pendingCount} venta(s) guardadas offline en el dispositivo (sin conexión)`
          }
          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold shadow-sm transition active:scale-95 ${
            isOnline
              ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 animate-pulse cursor-pointer'
              : 'bg-amber-200/90 text-amber-950 cursor-default'
          }`}
        >
          <RefreshCw className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>
            {pendingCount} {pendingCount === 1 ? 'offline' : 'offlines'}
          </span>
        </button>
      )}

      <span
        className={`hidden sm:inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-bold ${
          isOnline
            ? 'bg-emerald-100/90 text-emerald-900'
            : 'bg-amber-100 text-amber-900 animate-pulse'
        }`}
      >
        {isOnline ? (
          <Wifi className="h-3 w-3 text-emerald-700" />
        ) : (
          <WifiOff className="h-3 w-3 text-amber-700" />
        )}
        {`${statusPrefix} • ${isOnline ? 'ONLINE' : 'OFFLINE'}`}
      </span>
    </>
  );
};
