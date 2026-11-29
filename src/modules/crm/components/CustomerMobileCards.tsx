import React from 'react';
import { Clock, Pencil, Percent, ShoppingCart, Trash2 } from 'lucide-react';
import { formatIvaConditionLabel } from '../../../constants/fiscal.constants';
import { BranchType, CustomerItem } from '../../../types/domain.types';
import {
  formatCustomerCaptureDate,
  getCustomerInternalNumber,
} from '../utils/customer-helpers';
import { CustomerDiscountBadge } from './CustomerDiscountBadge';

interface CustomerMobileCardsProps {
  customers: CustomerItem[];
  loading: boolean;
  canSell: boolean;
  userBranch: BranchType;
  onOpenEditCustomer: (cust: CustomerItem) => void;
  onOpenEditDiscount: (cust: CustomerItem) => void;
  onDeleteCustomer: (cust: CustomerItem) => void;
  onSelectCustomerForSale: (cust: CustomerItem) => void;
}

export const CustomerMobileCards: React.FC<CustomerMobileCardsProps> = ({
  customers,
  loading,
  canSell,
  userBranch,
  onOpenEditCustomer,
  onOpenEditDiscount,
  onDeleteCustomer,
  onSelectCustomerForSale,
}) => {
  return (
    <div className="grid grid-cols-1 gap-2 md:hidden">
      {loading ? (
        <div className="p-6 text-center text-xs text-slate-600">
          Cargando clientes desde MongoDB Atlas...
        </div>
      ) : customers.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-600 bg-white border border-slate-200 rounded">
          No se encontraron clientes con ese criterio.
        </div>
      ) : (
        customers.map((customer, index) => (
          <div
            key={customer._id}
            className={`rounded border border-[#B8D4EC] p-3 shadow-sm ${
              index % 2 === 0 ? 'bg-[#E5E5F7]' : 'bg-[#F4F4FB]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-mono text-slate-500">
                  Nº Interno #{getCustomerInternalNumber(index)} •{' '}
                  {customer.branch || userBranch}
                </span>
                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {customer.fullName}
                </h3>
                <a
                  href={`mailto:${customer.email}`}
                  className="block text-xs text-blue-700 underline truncate"
                >
                  {customer.email}
                </a>
              </div>

              <div className="shrink-0 text-right">
                <CustomerDiscountBadge customer={customer} variant="mobile" />
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-600">
              <div className="flex items-center gap-1 min-w-0">
                <Clock className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  Carga: {formatCustomerCaptureDate(customer)}
                </span>
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#1B5E91]">
                {formatIvaConditionLabel(customer.ivaCondition)}
                {customer.taxId
                  ? ` • CUIT ${customer.taxId}`
                  : customer.dni
                    ? ` • DNI ${customer.dni}`
                    : ''}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-slate-300/80 pt-2">
              <button
                type="button"
                onClick={() => onOpenEditCustomer(customer)}
                className="justi-btn-primary py-2 text-xs font-bold flex items-center justify-center"
              >
                <Pencil className="mr-1 h-3.5 w-3.5" />
                Modificar
              </button>
              <button
                type="button"
                onClick={() => onDeleteCustomer(customer)}
                className="rounded border border-rose-400 bg-rose-50 dark:bg-rose-950/40 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 flex items-center justify-center"
              >
                <Trash2 className="mr-1 h-3.5 w-3.5" />
                Eliminar
              </button>
              <button
                type="button"
                onClick={() => onOpenEditDiscount(customer)}
                className="rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/40 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 flex items-center justify-center"
              >
                <Percent className="mr-1 h-3.5 w-3.5" />
                Editar % CRM
              </button>
              {canSell && (
                <button
                  type="button"
                  onClick={() => onSelectCustomerForSale(customer)}
                  className="justi-btn-primary py-2 text-xs font-bold flex items-center justify-center"
                >
                  <ShoppingCart className="mr-1 h-3.5 w-3.5" />
                  Facturar en Caja
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};
