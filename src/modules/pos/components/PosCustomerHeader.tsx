import React from 'react';
import { getComprobanteLetter } from '../../../constants/fiscal.constants';
import { CustomerItem, UserProfile } from '../../../types/domain.types';
import { PosCustomerAutocomplete } from './PosCustomerAutocomplete';
import { PosCustomerCrmBadge } from './PosCustomerCrmBadge';
import { PosFiscalSummaryBox } from './PosFiscalSummaryBox';
import { PosReceiptMetaFields } from './PosReceiptMetaFields';

interface PosCustomerHeaderProps {
  user: UserProfile;
  todayFormatted: string;
  comprobante: string;
  setComprobante: (val: string) => void;
  sucursal: 'LOCALES' | 'CARRERAS';
  setSucursal: (val: 'LOCALES' | 'CARRERAS') => void;
  assignedBranch: 'LOCALES' | 'CARRERAS';
  isBranchLocked: boolean;
  remitoNumber: string;
  setRemitoNumber: (val: string) => void;
  customerSearch: string;
  setCustomerSearch: (val: string) => void;
  showCustomerDropdown: boolean;
  setShowCustomerDropdown: (val: boolean) => void;
  customerResults: CustomerItem[];
  selectedCustomer: CustomerItem | null;
  setSelectedCustomer: (cust: CustomerItem | null) => void;
  applyCrmDiscount: boolean;
  setApplyCrmDiscount: (val: boolean) => void;
  defaultCustomerLabel: string;
  onGoToClientes: () => void;
}

export const PosCustomerHeader: React.FC<PosCustomerHeaderProps> = ({
  user,
  todayFormatted,
  comprobante,
  setComprobante,
  sucursal,
  setSucursal,
  assignedBranch,
  isBranchLocked,
  remitoNumber,
  setRemitoNumber,
  customerSearch,
  setCustomerSearch,
  showCustomerDropdown,
  setShowCustomerDropdown,
  customerResults,
  selectedCustomer,
  setSelectedCustomer,
  applyCrmDiscount,
  setApplyCrmDiscount,
  defaultCustomerLabel,
  onGoToClientes,
}) => {
  return (
    <div className="rounded border border-slate-300 dark:border-slate-700 bg-[#F4F9FE] dark:bg-slate-900 p-2.5 sm:p-3 shadow-sm transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-5 space-y-2.5 text-xs">
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
            <div>
              <label
                htmlFor="pos-sale-date"
                className="block sm:inline sm:w-20 font-semibold text-slate-700 dark:text-slate-200 mb-0.5 sm:mb-0"
              >
                Fecha:
              </label>
              <input
                id="pos-sale-date"
                name="sale-date"
                type="text"
                readOnly
                autoComplete="off"
                value={todayFormatted}
                className="justi-input w-full sm:w-28 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 dark:border-slate-700"
              />
            </div>
            <div className="sm:hidden flex items-end justify-end">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-lg font-black text-slate-900 dark:text-slate-100 shadow-sm">
                {getComprobanteLetter(comprobante)}
              </span>
            </div>
          </div>

          <PosCustomerAutocomplete
            customerSearch={customerSearch}
            setCustomerSearch={setCustomerSearch}
            showCustomerDropdown={showCustomerDropdown}
            setShowCustomerDropdown={setShowCustomerDropdown}
            customerResults={customerResults}
            setSelectedCustomer={setSelectedCustomer}
            setApplyCrmDiscount={setApplyCrmDiscount}
            defaultCustomerLabel={defaultCustomerLabel}
            onGoToClientes={onGoToClientes}
          />

          <PosCustomerCrmBadge
            selectedCustomer={selectedCustomer}
            applyCrmDiscount={applyCrmDiscount}
            setApplyCrmDiscount={setApplyCrmDiscount}
            onRemoveCustomer={() => {
              setSelectedCustomer(null);
              setCustomerSearch(defaultCustomerLabel);
            }}
          />

          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <label
              htmlFor="pos-cashier-name"
              className="sm:w-20 font-semibold text-slate-700 dark:text-slate-200"
            >
              Vendedor:
            </label>
            <input
              id="pos-cashier-name"
              name="cashier-name"
              type="text"
              readOnly
              autoComplete="off"
              value={user.fullName}
              className="justi-input w-full sm:w-52 bg-slate-100 dark:bg-slate-800/80 font-semibold text-slate-800 dark:text-slate-100 dark:border-slate-700 cursor-default"
            />
          </div>
        </div>

        <PosFiscalSummaryBox
          comprobante={comprobante}
          selectedCustomer={selectedCustomer}
        />

        <PosReceiptMetaFields
          comprobante={comprobante}
          setComprobante={setComprobante}
          sucursal={sucursal}
          setSucursal={setSucursal}
          assignedBranch={assignedBranch}
          isBranchLocked={isBranchLocked}
          remitoNumber={remitoNumber}
          setRemitoNumber={setRemitoNumber}
        />
      </div>
    </div>
  );
};
