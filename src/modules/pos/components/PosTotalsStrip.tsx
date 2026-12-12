import React from 'react';
import { formatPesos } from '../../../utils/formatters';
import { PosCartTotals } from '../utils/pos-calculations';

interface PosTotalsStripProps {
  totals: PosCartTotals;
}

export const PosTotalsStrip: React.FC<PosTotalsStripProps> = ({ totals }) => {
  return (
    <div className="justi-totals-strip dark:bg-slate-900 p-2.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center text-xs">
      <div>
        <div className="font-bold text-slate-900 dark:text-slate-200 mb-0.5 text-[11px]">
          Total Neto
        </div>
        <div className="rounded bg-slate-200 dark:bg-slate-800 dark:text-slate-100 px-2 py-1 text-right font-mono font-bold">
          {formatPesos(totals.netWithoutTax)}
        </div>
      </div>
      <div>
        <div className="font-bold text-slate-900 dark:text-slate-200 mb-0.5 text-[11px]">
          Total Exento
        </div>
        <div className="rounded bg-slate-200 dark:bg-slate-800 dark:text-slate-100 px-2 py-1 text-right font-mono font-bold">
          {formatPesos(0)}
        </div>
      </div>
      <div>
        <div className="font-bold text-slate-900 dark:text-slate-200 mb-0.5 text-[11px]">
          Total I.V.A.
        </div>
        <div className="rounded bg-slate-200 dark:bg-slate-800 dark:text-slate-100 px-2 py-1 text-right font-mono font-bold">
          {formatPesos(totals.ivaAmount)}
        </div>
      </div>
      <div>
        <div className="font-bold text-slate-900 dark:text-slate-200 mb-0.5 text-[11px]">
          Imp. Internos
        </div>
        <div className="rounded bg-slate-200 dark:bg-slate-800 dark:text-slate-100 px-2 py-1 text-right font-mono font-bold">
          {formatPesos(0)}
        </div>
      </div>
      <div>
        <div className="font-bold text-slate-900 dark:text-slate-200 mb-0.5 text-[11px]">
          Descuentos / Rec.
        </div>
        <div className="rounded bg-white dark:bg-slate-800 border dark:border-slate-700 px-2 py-1 text-right font-mono font-bold text-emerald-800 dark:text-emerald-400">
          {totals.discountPesos > 0
            ? `-${formatPesos(totals.discountPesos)}`
            : formatPesos(0)}
        </div>
      </div>
      <div>
        <div className="font-bold text-slate-900 dark:text-slate-200 mb-0.5 text-[11px]">
          T O T A L
        </div>
        <div className="rounded bg-white dark:bg-slate-800 border border-[#1B5E91] dark:border-sky-500 px-2 py-1 text-right font-mono font-extrabold text-[#1B5E91] dark:text-sky-300">
          ${formatPesos(totals.finalTotalPesos)}
        </div>
      </div>
    </div>
  );
};
