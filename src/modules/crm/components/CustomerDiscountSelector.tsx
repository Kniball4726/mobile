import React from 'react';
import { Percent } from 'lucide-react';
import { QUICK_DISCOUNTS } from '../constants/crm.constants';

interface CustomerDiscountSelectorProps {
  value: string;
  onChange: (val: string) => void;
}

export const CustomerDiscountSelector: React.FC<
  CustomerDiscountSelectorProps
> = ({ value, onChange }) => {
  return (
    <div>
      <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1 flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Percent className="h-3.5 w-3.5 text-[#1B5E91] dark:text-sky-400" />
          Descuento de 1 solo uso *:
        </span>
        <span className="text-[10px] text-slate-500 font-normal">
          Toque rápido o ingrese valor
        </span>
      </label>

      {/* Fila de Botones Rápidos */}
      <div className="grid grid-cols-5 gap-1.5 mb-2">
        {QUICK_DISCOUNTS.map((pct) => {
          const isSelected = Number(value) === pct;
          return (
            <button
              key={pct}
              type="button"
              onClick={() => onChange(String(pct))}
              className={`py-1.5 text-xs font-extrabold rounded border transition active:scale-95 flex items-center justify-center ${
                isSelected
                  ? 'bg-[#1B5E91] text-white border-[#1B5E91] shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-[#9CC2E5] dark:border-slate-700 hover:bg-[#DCEAF7] dark:hover:bg-slate-700'
              }`}
            >
              {pct}%
            </button>
          );
        })}
      </div>

      {/* Input Manual y Detalle */}
      <div className="flex items-center gap-2">
        <div className="relative w-28">
          <input
            type="number"
            min={0}
            max={100}
            step={1}
            required
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="justi-input w-full font-bold text-emerald-800 dark:text-emerald-400 pr-6"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
            %
          </span>
        </div>
        <span className="text-xs text-slate-600 dark:text-slate-400">
          Se consumirá al cobrar en mostrador
        </span>
      </div>
    </div>
  );
};
