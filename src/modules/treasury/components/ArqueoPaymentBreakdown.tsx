import React from 'react';
import { ClosureSummary } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';

interface ArqueoPaymentBreakdownProps {
  summary: ClosureSummary;
}

export const ArqueoPaymentBreakdown: React.FC<ArqueoPaymentBreakdownProps> = ({
  summary,
}) => {
  return (
    <div className="border border-[#80AED8] dark:border-slate-700 rounded bg-white dark:bg-slate-850 overflow-hidden shadow-sm">
      <div className="bg-[#4E8EC2] dark:bg-slate-800 text-white px-3 py-1.5 flex items-center justify-between font-bold text-xs border-b border-transparent dark:border-slate-700">
        <span>Totales Vendidos por Forma de Pago</span>
        <span className="font-mono text-white dark:text-sky-300">
          Total Facturado: ${formatPesos(summary.totalSales)}
        </span>
      </div>
      <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-white dark:bg-slate-900/60">
        <div className="flex items-center justify-between p-2.5 rounded bg-[#F4F8FC] dark:bg-slate-800/80 border border-[#DCEAF7] dark:border-slate-700">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            💵 Efectivo:
          </span>
          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-sm">
            ${formatPesos(summary.totalsByMethod.cash)}
          </span>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded bg-[#F4F8FC] dark:bg-slate-800/80 border border-[#DCEAF7] dark:border-slate-700">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            💳 Tarjeta Débito / Crédito:
          </span>
          <span className="font-mono font-bold text-slate-900 dark:text-slate-100 text-sm">
            ${formatPesos(summary.totalsByMethod.card)}
          </span>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded bg-[#F4F8FC] dark:bg-slate-800/80 border border-[#DCEAF7] dark:border-slate-700">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            📱 QR Mercado Pago:
          </span>
          <span className="font-mono font-bold text-sky-700 dark:text-sky-400 text-sm">
            ${formatPesos(summary.totalsByMethod.qrMp)}
          </span>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded bg-[#F4F8FC] dark:bg-slate-800/80 border border-[#DCEAF7] dark:border-slate-700">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            🏃 QR Sport Club:
          </span>
          <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400 text-sm">
            ${formatPesos(summary.totalsByMethod.qrSc)}
          </span>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded bg-[#F4F8FC] dark:bg-slate-800/80 border border-[#DCEAF7] dark:border-slate-700">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            🔄 Canjes / Diferencia Vuelto:
          </span>
          <span className="font-mono font-bold text-amber-700 dark:text-amber-400 text-sm">
            ${formatPesos(summary.totalsByMethod.canjes)}
          </span>
        </div>
        {summary.totalsByMethod.other > 0 && (
          <div className="flex items-center justify-between p-2.5 rounded bg-[#F4F8FC] dark:bg-slate-800/80 border border-[#DCEAF7] dark:border-slate-700">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              🌐 Otros / Transferencias:
            </span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">
              ${formatPesos(summary.totalsByMethod.other)}
            </span>
          </div>
        )}
      </div>
      <div className="bg-[#E5EFF8] dark:bg-slate-800/90 px-3 py-1.5 border-t border-[#80AED8] dark:border-slate-700 flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
        <span>
          Cantidad de comprobantes en turno:{' '}
          <strong className="text-slate-800 dark:text-slate-200">
            {summary.totalSalesCount}
          </strong>
        </span>
        <span>
          Total cobrado:{' '}
          <strong className="text-slate-800 dark:text-slate-200">
            ${formatPesos(summary.totalSales)}
          </strong>
        </span>
      </div>
    </div>
  );
};
