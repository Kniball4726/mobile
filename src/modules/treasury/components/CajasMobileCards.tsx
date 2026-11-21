import React from 'react';
import { CashRegisterRecord } from '../../../types/domain.types';
import { CajaActionButtons, CajaStatusBadge } from './CajaStatusAndActions';

interface CajasMobileCardsProps {
  registers: CashRegisterRecord[];
  canCloseRegisters: boolean;
  onOpenCloseModal: (reg: CashRegisterRecord) => void;
  onViewSummaryModal: (reg: CashRegisterRecord) => void;
}

export const CajasMobileCards: React.FC<CajasMobileCardsProps> = ({
  registers,
  canCloseRegisters,
  onOpenCloseModal,
  onViewSummaryModal,
}) => {
  return (
    <div className="md:hidden space-y-2">
      {registers.length === 0 ? (
        <div className="rounded border border-dashed border-slate-300 dark:border-slate-700 p-4 text-center text-xs text-slate-500 dark:text-slate-400">
          No hay cajas que coincidan con los filtros seleccionados.
        </div>
      ) : (
        registers.map((reg, i) => (
          <div
            key={reg.id}
            className={`rounded border border-[#80AED8] dark:border-slate-700 p-3 text-xs shadow-sm transition-colors ${
              i % 2 === 0
                ? 'bg-[#E5E5F7] dark:bg-slate-800/90'
                : 'bg-[#F4F4FB] dark:bg-slate-800/60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                  Sucursal {reg.branch}
                </span>
                <h3 className="text-sm font-bold text-[#1B5E91] dark:text-sky-400">
                  {reg.boxType}
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Usuario: {reg.userFullName}
                </p>
              </div>
              <CajaStatusBadge status={reg.status} />
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-slate-300/80 dark:border-slate-700 pt-2">
              <div>
                <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                  Abierta: {reg.openedAt}
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Saldo: ${reg.currentBalance.toLocaleString('es-AR')}
                </span>
              </div>
              <CajaActionButtons
                register={reg}
                canCloseRegisters={canCloseRegisters}
                onOpenCloseModal={onOpenCloseModal}
                onViewSummaryModal={onViewSummaryModal}
                variant="mobile"
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
};
