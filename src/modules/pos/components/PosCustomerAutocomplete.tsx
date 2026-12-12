import React from 'react';
import { UserPlus } from 'lucide-react';
import { formatIvaConditionLabel } from '../../../constants/fiscal.constants';
import { CustomerItem } from '../../../types/domain.types';

interface PosCustomerAutocompleteProps {
  customerSearch: string;
  setCustomerSearch: (val: string) => void;
  showCustomerDropdown: boolean;
  setShowCustomerDropdown: (val: boolean) => void;
  customerResults: CustomerItem[];
  setSelectedCustomer: (cust: CustomerItem | null) => void;
  setApplyCrmDiscount: (val: boolean) => void;
  defaultCustomerLabel: string;
  onGoToClientes: () => void;
}

export const PosCustomerAutocomplete: React.FC<PosCustomerAutocompleteProps> = ({
  customerSearch,
  setCustomerSearch,
  showCustomerDropdown,
  setShowCustomerDropdown,
  customerResults,
  setSelectedCustomer,
  setApplyCrmDiscount,
  defaultCustomerLabel,
  onGoToClientes,
}) => {
  return (
    <div className="space-y-1.5 sm:space-y-0 sm:flex sm:items-center gap-2 relative">
      <label
        htmlFor="pos-customer-search"
        className="block sm:w-20 font-semibold text-slate-700 dark:text-slate-200"
      >
        Cliente:
      </label>
      <div className="flex flex-col sm:flex-row flex-1 gap-1.5">
        <div className="relative flex-1">
          <input
            id="pos-customer-search"
            name="customer-search"
            type="text"
            value={customerSearch}
            autoComplete="off"
            spellCheck={false}
            onFocus={() => setShowCustomerDropdown(true)}
            onBlur={() => {
              if (!customerSearch.trim()) {
                setCustomerSearch(defaultCustomerLabel);
              }
            }}
            onChange={(e) => {
              setCustomerSearch(e.target.value);
              setSelectedCustomer(null);
              setShowCustomerDropdown(true);
            }}
            placeholder="Buscar cliente por nombre, email, DNI o CUIT…"
            className="justi-input w-full font-medium bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 dark:border-slate-700"
          />

          {showCustomerDropdown && customerResults.length > 0 && (
            <div className="absolute left-0 right-0 mt-1 max-h-56 overflow-y-auto rounded border border-[#4E8EC2] dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl z-30">
              {customerResults.map((c) => (
                <button
                  key={c._id}
                  type="button"
                  onClick={() => {
                    setSelectedCustomer(c);
                    setCustomerSearch(c.fullName);
                    setShowCustomerDropdown(false);
                    setApplyCrmDiscount(true);
                  }}
                  className="flex w-full items-center justify-between border-b border-slate-100 dark:border-slate-700 px-3 py-2.5 text-left text-xs hover:bg-[#E8F2FC] dark:hover:bg-slate-700"
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-bold text-slate-800 dark:text-slate-100 truncate">
                      {c.fullName}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {c.email} · {formatIvaConditionLabel(c.ivaCondition)}
                      {c.taxId
                        ? ` · CUIT ${c.taxId}`
                        : c.dni
                          ? ` · DNI ${c.dni}`
                          : ''}
                    </p>
                  </div>
                  {c.activeDiscount?.isAvailable && c.activeDiscount.percentage > 0 ? (
                    <span className="shrink-0 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-400 dark:border-emerald-700 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                      {c.activeDiscount.percentage}% DTO CRM
                    </span>
                  ) : (
                    <span className="shrink-0 text-[10px] text-slate-400 dark:text-slate-500">
                      0% Dto
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onGoToClientes}
          className="justi-btn-primary w-full sm:w-auto py-2 sm:py-1"
        >
          <UserPlus className="mr-1 h-3.5 w-3.5" />
          Agregar Cliente
        </button>
      </div>
    </div>
  );
};
