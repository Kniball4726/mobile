import React from 'react';
import { CashRegisterRecord } from '../../../types/domain.types';

interface CajaStatusBadgeProps {
  status: CashRegisterRecord['status'];
}

export const CajaStatusBadge: React.FC<CajaStatusBadgeProps> = ({ status }) => (
  <span
    className={`rounded px-2 py-0.5 text-[10px] font-bold ${
      status === 'ABIERTA'
        ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-400 dark:border-emerald-700'
        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
    }`}
  >
    {status}
  </span>
);

interface CajaActionButtonsProps {
  register: CashRegisterRecord;
  canCloseRegisters: boolean;
  onOpenCloseModal: (reg: CashRegisterRecord) => void;
  onViewSummaryModal: (reg: CashRegisterRecord) => void;
  variant?: 'mobile' | 'desktop';
}

export const CajaActionButtons: React.FC<CajaActionButtonsProps> = ({
  register,
  canCloseRegisters,
  onOpenCloseModal,
  onViewSummaryModal,
  variant = 'desktop',
}) => {
  const isMobile = variant === 'mobile';

  return (
    <div
      className={
        isMobile
          ? 'flex items-center gap-1.5'
          : 'flex items-center justify-center gap-1.5'
      }
    >
      {canCloseRegisters && register.status === 'ABIERTA' && (
        <button
          type="button"
          onClick={() => onOpenCloseModal(register)}
          className={
            isMobile
              ? 'justi-btn-primary py-1 px-2.5 font-bold text-xs'
              : 'justi-btn-primary text-[11px] py-0.5 px-2 font-bold'
          }
        >
          Arqueo / Cerrar
        </button>
      )}
      {register.status === 'CERRADA' && (
        <button
          type="button"
          onClick={() => onViewSummaryModal(register)}
          className={
            isMobile
              ? 'rounded border border-[#80AED8] dark:border-slate-600 bg-white dark:bg-slate-700 text-[#1B5E91] dark:text-sky-300 hover:bg-[#DCEAF7] dark:hover:bg-slate-600 py-1 px-2.5 font-bold text-xs transition-colors'
              : 'rounded border border-[#80AED8] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#1B5E91] dark:text-sky-300 hover:bg-[#DCEAF7] dark:hover:bg-slate-700 text-[11px] py-0.5 px-2 font-semibold transition-colors'
          }
        >
          Ver Arqueo
        </button>
      )}
    </div>
  );
};
