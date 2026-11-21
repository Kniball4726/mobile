import React from 'react';
import { BranchType, CashRegisterRecord } from '../../../types/domain.types';
import { CajaActionButtons, CajaStatusBadge } from './CajaStatusAndActions';

interface CajasDesktopTableProps {
  registers: CashRegisterRecord[];
  effectiveBranch: BranchType;
  canCloseRegisters: boolean;
  onOpenCloseModal: (reg: CashRegisterRecord) => void;
  onViewSummaryModal: (reg: CashRegisterRecord) => void;
}

export const CajasDesktopTable: React.FC<CajasDesktopTableProps> = ({
  registers,
  effectiveBranch,
  canCloseRegisters,
  onOpenCloseModal,
  onViewSummaryModal,
}) => {
  return (
    <div className="hidden md:block border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-900 overflow-x-auto rounded-sm shadow-sm">
      <div className="bg-[#4E8EC2] dark:bg-slate-800 px-3 py-1.5 text-white flex items-center justify-between text-xs border-b border-transparent dark:border-slate-700">
        <span>{registers.length} registro(s) encontrado(s)</span>
        <span>Sucursal {effectiveBranch}</span>
      </div>
      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr className="bg-[#DCEAF7] dark:bg-slate-800/90 text-[#1B5E91] dark:text-sky-300 border-b border-[#80AED8] dark:border-slate-700">
            <th className="py-2 px-2">Usuario</th>
            <th className="py-2 px-2">Sucursal</th>
            <th className="py-2 px-2">Tipo Caja</th>
            <th className="py-2 px-2">Abierta</th>
            <th className="py-2 px-2">Cerrada</th>
            <th className="py-2 px-2">Estado</th>
            <th className="py-2 px-2 text-right">Saldo Actual</th>
            <th className="py-2 px-2 text-center">Acción</th>
          </tr>
        </thead>
        <tbody>
          {registers.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="py-6 text-center text-slate-500 dark:text-slate-400"
              >
                No hay cajas registradas para los filtros aplicados.
              </td>
            </tr>
          ) : (
            registers.map((reg, i) => (
              <tr
                key={reg.id}
                className={`border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 ${
                  i % 2 === 0 ? 'justi-table-row-even' : 'justi-table-row-odd'
                }`}
              >
                <td className="py-2 px-2 font-semibold">{reg.userFullName}</td>
                <td className="py-2 px-2">{reg.branch}</td>
                <td className="py-2 px-2 font-bold text-[#1B5E91] dark:text-sky-400">
                  {reg.boxType}
                </td>
                <td className="py-2 px-2">{reg.openedAt}</td>
                <td className="py-2 px-2">{reg.closedAt || '-'}</td>
                <td className="py-2 px-2">
                  <CajaStatusBadge status={reg.status} />
                </td>
                <td className="py-2 px-2 text-right font-mono font-bold text-slate-900 dark:text-white">
                  ${reg.currentBalance.toLocaleString('es-AR')}
                </td>
                <td className="py-2 px-2 text-center">
                  <CajaActionButtons
                    register={reg}
                    canCloseRegisters={canCloseRegisters}
                    onOpenCloseModal={onOpenCloseModal}
                    onViewSummaryModal={onViewSummaryModal}
                    variant="desktop"
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
