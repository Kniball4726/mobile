import React from 'react';
import { DISCOUNT_PRESETS_ITEM } from '../constants/pos.constants';
import { formatDiscountInput } from '../utils/pos-calculations';

interface PosDiscountControlProps {
  productId: string;
  descPercent: number;
  discountInput?: string;
  variant: 'mobile' | 'desktop';
  onUpdateItemDiscountRaw: (productId: string, raw: string) => void;
  onUpdateItemDiscount: (productId: string, discount: number) => void;
  onFinalizeItemDiscount: (productId: string) => void;
}

export const PosDiscountControl: React.FC<PosDiscountControlProps> = ({
  productId,
  descPercent,
  discountInput,
  variant,
  onUpdateItemDiscountRaw,
  onUpdateItemDiscount,
  onFinalizeItemDiscount,
}) => {
  const inputValue =
    discountInput !== undefined ? discountInput : formatDiscountInput(descPercent);
  const inputId = `${variant}-item-discount-${productId}`;

  if (variant === 'mobile') {
    return (
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-2 rounded border border-slate-200">
        <div className="flex items-center gap-1">
          <label
            htmlFor={inputId}
            className="text-[11px] font-bold text-[#1B5E91]"
          >
            Desc/Rec:
          </label>
          <input
            id={inputId}
            name={`item-discount-${variant}-${productId}`}
            type="text"
            value={inputValue}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => onUpdateItemDiscountRaw(productId, e.target.value)}
            onBlur={() => onFinalizeItemDiscount(productId)}
            placeholder="Ej.: -15%…"
            title="Descuento (ej. -15 o 15) o recargo (+10)"
            className="justi-input w-20 text-right font-mono font-bold py-1 px-1.5 text-xs text-emerald-800 focus:bg-emerald-50"
          />
          <span className="text-[10px] font-bold text-emerald-800">%</span>
        </div>
        <div className="flex items-center gap-1">
          {DISCOUNT_PRESETS_ITEM.map((pct) => (
            <button
              key={pct}
              type="button"
              aria-pressed={descPercent === pct}
              onClick={() => onUpdateItemDiscount(productId, pct)}
              className={`px-1.5 py-0.5 text-[10px] rounded font-bold transition-colors motion-reduce:transition-none ${
                descPercent === pct
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {pct === 0 ? '0%' : `-${pct}%`}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center justify-end gap-1">
        <input
          id={inputId}
          name={`item-discount-${variant}-${productId}`}
          type="text"
          value={inputValue}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => onUpdateItemDiscountRaw(productId, e.target.value)}
          onBlur={() => onFinalizeItemDiscount(productId)}
          aria-label="Descuento o recargo porcentual"
          placeholder="Ej.: -15%…"
          className="justi-input w-20 text-right font-mono font-bold py-1 px-1.5 text-xs text-emerald-800 dark:text-emerald-400 bg-white dark:bg-slate-900 dark:border-slate-700 focus:bg-emerald-50 dark:focus:bg-slate-800"
          title="Descuento (ej. -15 o 15) o recargo (+10)"
        />
        <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400">
          %
        </span>
      </div>
      <div className="flex items-center gap-0.5">
        {DISCOUNT_PRESETS_ITEM.map((pct) => (
          <button
            key={pct}
            type="button"
            aria-pressed={descPercent === pct}
            onClick={() => onUpdateItemDiscount(productId, pct)}
            className={`px-1 py-0.5 text-[9px] rounded font-bold transition-colors motion-reduce:transition-none ${
              descPercent === pct
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-100 dark:hover:bg-slate-600'
            }`}
          >
            {pct === 0 ? '0%' : `-${pct}%`}
          </button>
        ))}
      </div>
    </div>
  );
};
