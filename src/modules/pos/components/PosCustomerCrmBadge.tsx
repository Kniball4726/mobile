import React from 'react';
import { Sparkles } from 'lucide-react';
import { CustomerItem } from '../../../types/domain.types';

interface PosCustomerCrmBadgeProps {
  selectedCustomer: CustomerItem | null;
  applyCrmDiscount: boolean;
  setApplyCrmDiscount: (val: boolean) => void;
  onRemoveCustomer: () => void;
}

export const PosCustomerCrmBadge: React.FC<PosCustomerCrmBadgeProps> = ({
  selectedCustomer,
  applyCrmDiscount,
  setApplyCrmDiscount,
  onRemoveCustomer,
}) => {
  if (!selectedCustomer) return null;

  return (
    <div className="sm:ml-20 rounded border border-[#9CC2E5] dark:border-slate-700 bg-[#DCEAF7] dark:bg-slate-800/90 px-2.5 py-2 text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
      <div className="truncate">
        <span className="font-bold text-[#1B5E91] dark:text-sky-300">
          Cliente CRM: {selectedCustomer.fullName}
        </span>{' '}
        <span className="text-slate-600 dark:text-slate-400">
          ({selectedCustomer.email})
        </span>
      </div>
      <div className="flex items-center gap-2">
        {selectedCustomer.activeDiscount?.isAvailable &&
        selectedCustomer.activeDiscount.percentage > 0 ? (
          <label className="inline-flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-400 cursor-pointer">
            <input
              name="apply-crm-discount"
              type="checkbox"
              checked={applyCrmDiscount}
              onChange={(e) => setApplyCrmDiscount(e.target.checked)}
            />
            <Sparkles className="h-3.5 w-3.5" />
            Aplicar {selectedCustomer.activeDiscount.percentage}% Dto. Único
          </label>
        ) : (
          <span className="text-amber-800 dark:text-amber-400 font-semibold">
            Sin descuento activo{' '}
            {selectedCustomer.activeDiscount?.consumedInSaleNumber
              ? `(Ya usado en ${selectedCustomer.activeDiscount.consumedInSaleNumber})`
              : ''}
          </span>
        )}

        <button
          type="button"
          onClick={onRemoveCustomer}
          className="text-[11px] font-bold text-red-600 dark:text-red-400 hover:underline ml-1"
          title="Quitar cliente y volver a Consumidor Final"
        >
          (Quitar)
        </button>
      </div>
    </div>
  );
};
