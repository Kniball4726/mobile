import React from 'react';
import { DoorOpen, Lock } from 'lucide-react';
import { CashRegisterRecord } from '../../../types/domain.types';

interface CajaControlCardProps {
  isCajaOpen: boolean;
  activeRegister: CashRegisterRecord | null;
  onOpen: () => void;
  onClose: () => void;
}

const BASE =
  'col-span-2 sm:col-span-1 h-28 sm:h-32 sm:w-44 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-md active:scale-[0.97] transition-all duration-200 border-2 ring-4 text-white group relative overflow-hidden';

/** Tarjeta principal del cajero: abrir turno (caja cerrada) o cerrar y arquear (caja abierta). */
export const CajaControlCard: React.FC<CajaControlCardProps> = ({
  isCajaOpen,
  activeRegister,
  onOpen,
  onClose,
}) => {
  if (!isCajaOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className={`${BASE} bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 border-emerald-300 dark:border-emerald-400 ring-emerald-500/25`}
        title="Abrir turno de caja para comenzar a vender"
      >
        <div className="absolute top-1.5 right-1.5">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>
        </div>
        <div className="p-2 rounded-full bg-white/20 mb-1 shadow-inner group-hover:scale-110 transition-transform">
          <DoorOpen className="h-6 w-6 text-white" />
        </div>
        <span className="text-xs sm:text-sm font-black tracking-wide uppercase leading-tight drop-shadow-xs">
          Abrir Caja
        </span>
        <span className="text-[10px] font-semibold text-emerald-100 mt-0.5 leading-none">
          Habilitar turno de venta
        </span>
        <span className="mt-1 text-[9px] font-bold bg-amber-400/90 text-slate-900 px-2 py-0.5 rounded-full shadow-xs">
          Turno Cerrado
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClose}
      className={`${BASE} bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-red-500 border-rose-300 dark:border-rose-400 ring-rose-500/25`}
      title="Realizar arqueo y cerrar turno de caja"
    >
      <div className="absolute top-1.5 right-1.5">
        <span className="flex h-2.5 w-2.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
      </div>
      <div className="p-2 rounded-full bg-white/20 mb-1 shadow-inner group-hover:scale-110 transition-transform">
        <Lock className="h-6 w-6 text-white" />
      </div>
      <span className="text-xs sm:text-sm font-black tracking-wide uppercase leading-tight drop-shadow-xs">
        Cerrar Caja
      </span>
      <span className="text-[10px] font-semibold text-rose-100 mt-0.5 leading-none">
        Arqueo y fin de turno
      </span>
      <span className="mt-1 text-[9px] font-bold bg-white/25 px-2 py-0.5 rounded-full text-white shadow-xs">
        {activeRegister
          ? `Saldo: $${activeRegister.currentBalance.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`
          : '🟢 Caja Abierta'}
      </span>
    </button>
  );
};
