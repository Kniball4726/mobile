import React from 'react';
import { ClosureSummary } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';

interface ArqueoCashReconciliationProps {
  summary: ClosureSummary;
}

export const ArqueoCashReconciliation: React.FC<
  ArqueoCashReconciliationProps
> = ({ summary }) => {
  return (
    <div className="border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800/60 p-3 space-y-2">
      <h4 className="font-bold text-[#1B5E91] dark:text-sky-400 text-xs uppercase tracking-wide border-b border-slate-200 dark:border-slate-700 pb-1">
        Conciliación de Efectivo en Cajón
      </h4>
      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-600 dark:text-slate-400">
            Saldo Inicial en Efectivo:
          </span>
          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
            ${formatPesos(summary.initialBalance)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600 dark:text-slate-400">
            (+) Ventas cobradas en Efectivo:
          </span>
          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
            +${formatPesos(summary.totalsByMethod.cash)}
          </span>
        </div>
        {summary.operationsSummary.incomes > 0 && (
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">
              (+) Ingresos Extraordinarios:
            </span>
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              +${formatPesos(summary.operationsSummary.incomes)}
            </span>
          </div>
        )}
        {summary.operationsSummary.withdrawals > 0 && (
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">
              (-) Egresos Extraordinarios / Retiros:
            </span>
            <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">
              -${formatPesos(summary.operationsSummary.withdrawals)}
            </span>
          </div>
        )}
        {summary.operationsSummary.expenses > 0 && (
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">
              (-) Gastos de Sucursal:
            </span>
            <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">
              -${formatPesos(summary.operationsSummary.expenses)}
            </span>
          </div>
        )}
        <div className="flex justify-between border-t border-slate-300 dark:border-slate-700 pt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <span>Efectivo Teórico Esperado en Cajón:</span>
          <span className="font-mono text-[#1B5E91] dark:text-sky-300 font-extrabold text-base">
            ${formatPesos(summary.expectedCash)}
          </span>
        </div>
      </div>
    </div>
  );
};
