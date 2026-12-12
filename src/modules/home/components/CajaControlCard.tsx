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
  'justi-cash-action col-span-2 sm:col-span-1';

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
        className={`${BASE} justi-cash-action--open`}
        title="Abrir turno de caja para comenzar a vender"
      >
        <div className="rounded-lg bg-white/15 p-2">
          <DoorOpen className="h-6 w-6 text-white" />
        </div>
        <span className="text-sm font-bold leading-tight">
          Abrir Caja
        </span>
        <span className="text-sm font-medium text-white/90">
          Habilitar turno de venta
        </span>
        <span className="mt-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
          Turno Cerrado
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClose}
      className={`${BASE} justi-cash-action--closed`}
      title="Realizar arqueo y cerrar turno de caja"
    >
      <div className="rounded-lg bg-white/15 p-2">
        <Lock className="h-6 w-6 text-white" />
      </div>
      <span className="text-sm font-bold leading-tight">
        Cerrar Caja
      </span>
      <span className="text-sm font-medium text-white/90">
        Arqueo y fin de turno
      </span>
      <span className="mt-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
        {activeRegister
          ? `Saldo: $${activeRegister.currentBalance.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`
          : 'Caja Abierta'}
      </span>
    </button>
  );
};
