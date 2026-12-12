import React from 'react';
import { DISCOUNT_PRESETS_GENERAL } from '../constants/pos.constants';

interface PosGeneralDiscountBarProps {
  generalDiscountPercent: number;
  generalDiscountInput: string;
  onApplyGeneralDiscount: (pct: number) => void;
  onGeneralDiscountInputChange: (val: string) => void;
}

export const PosGeneralDiscountBar: React.FC<PosGeneralDiscountBarProps> = ({
  generalDiscountPercent,
  generalDiscountInput,
  onApplyGeneralDiscount,
  onGeneralDiscountInputChange,
}) => {
  return (
    <div className="p-2.5 bg-gradient-to-r from-[#DCEAF7] via-[#E8F2FC] to-[#DCEAF7] dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 border-y border-[#9CC2E5] dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2">
        <label
          htmlFor="pos-general-discount"
          className="font-bold text-[#1B5E91] dark:text-sky-300 text-xs uppercase tracking-wide"
        >
          Descuento General Venta:
        </label>
        <div className="flex items-center gap-1">
          <input
            id="pos-general-discount"
            name="general-discount"
            type="text"
            value={generalDiscountInput}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => onGeneralDiscountInputChange(e.target.value)}
            placeholder="Ej.: -15%…"
            className="justi-input w-24 text-right font-mono font-bold py-1 px-2 text-xs text-emerald-800 dark:text-emerald-400 bg-white dark:bg-slate-900 dark:border-slate-700 focus:bg-emerald-50 dark:focus:bg-slate-800"
            title="Ej: -15 o 15 para 15% de descuento, +10 para 10% de recargo"
          />
          <span className="font-bold text-emerald-800 dark:text-emerald-400 text-xs">
            %
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mr-1">
          Accesos rápidos:
        </span>
        {DISCOUNT_PRESETS_GENERAL.map((btn) => (
          <button
            key={btn.val}
            type="button"
            aria-pressed={generalDiscountPercent === btn.val}
            onClick={() => onApplyGeneralDiscount(btn.val)}
            className={`px-2.5 py-1 text-xs rounded font-bold transition-colors motion-reduce:transition-none ${
              generalDiscountPercent === btn.val
                ? 'bg-emerald-700 text-white shadow-sm ring-1 ring-emerald-800'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-700 hover:text-emerald-800 dark:hover:text-emerald-300'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};
