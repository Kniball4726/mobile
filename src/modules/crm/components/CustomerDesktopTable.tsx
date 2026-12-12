import React from 'react';
import { Pencil, Percent, Search, Trash2 } from 'lucide-react';
import { formatIvaConditionLabel } from '../../../constants/fiscal.constants';
import { BranchType, CustomerItem } from '../../../types/domain.types';
import {
  formatCustomerCaptureDate,
  getCustomerInternalNumber,
} from '../utils/customer-helpers';
import { CustomerDiscountBadge } from './CustomerDiscountBadge';

interface CustomerDesktopTableProps {
  customers: CustomerItem[];
  canSell: boolean;
  userBranch: BranchType;
  onOpenEditCustomer: (cust: CustomerItem) => void;
  onOpenEditDiscount: (cust: CustomerItem) => void;
  onDeleteCustomer: (cust: CustomerItem) => void;
  onSelectCustomerForSale: (cust: CustomerItem) => void;
}

export const CustomerDesktopTable: React.FC<CustomerDesktopTableProps> = ({
  customers,
  canSell,
  userBranch,
  onOpenEditCustomer,
  onOpenEditDiscount,
  onDeleteCustomer,
  onSelectCustomerForSale,
}) => {
  return (
    <div className="hidden md:block overflow-x-auto border border-[#80AED8] bg-white">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
            <th className="py-2 px-2 w-28 text-center">Acciones</th>
            <th className="py-2 px-2">Nº Interno</th>
            <th className="py-2 px-2">Cliente</th>
            <th className="py-2 px-2">Condición IVA</th>
            <th className="py-2 px-2">Email</th>
            <th className="py-2 px-2 text-center">Descuento CRM (1 Uso)</th>
            <th className="py-2 px-2">Fecha / Hora Carga</th>
            <th className="py-2 px-2">Sucursal</th>
            {canSell && (
              <th className="py-2 px-2 text-center">Enviar a POS</th>
            )}
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, index) => (
            <tr
              key={customer._id}
              className={`border-b border-slate-200 ${
                index % 2 === 0
                  ? 'justi-table-row-even'
                  : 'justi-table-row-odd'
              } hover:bg-[#D3E7F8]`}
            >
              <td className="py-1.5 px-2">
                <div className="flex items-center justify-center gap-1">
                  {canSell && (
                    <button
                      type="button"
                      onClick={() => onSelectCustomerForSale(customer)}
                      title="Seleccionar para Nueva Venta"
                      aria-label="Seleccionar cliente para Nueva Venta"
                      className="rounded border border-[#80AED8] bg-[#E8F2FC] dark:bg-slate-800 p-1 text-[#1B5E91] dark:text-sky-300 hover:bg-[#CBE3FA]"
                    >
                      <Search className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenEditCustomer(customer)}
                    title="Modificar datos del cliente"
                    aria-label="Modificar datos del cliente"
                    className="rounded border border-blue-400 bg-blue-50 dark:bg-slate-800 p-1 text-blue-700 dark:text-blue-300 hover:bg-blue-100"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenEditDiscount(customer)}
                    title="Actualizar % de Descuento CRM"
                    aria-label="Actualizar porcentaje de descuento CRM"
                    className="rounded border border-amber-400 bg-amber-50 dark:bg-slate-800 p-1 text-amber-700 dark:text-amber-300 hover:bg-amber-100"
                  >
                    <Percent className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomer(customer)}
                    title="Eliminar cliente"
                    aria-label="Eliminar cliente"
                    className="rounded border border-rose-300 bg-rose-50 dark:bg-slate-800 p-1 text-rose-600 dark:text-rose-400 hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
              <td className="py-1.5 px-2 font-mono">
                {getCustomerInternalNumber(index)}
              </td>
              <td className="py-1.5 px-2 font-semibold text-slate-900">
                {customer.fullName}
              </td>
              <td className="py-1.5 px-2">
                <div className="font-semibold text-slate-800">
                  {formatIvaConditionLabel(customer.ivaCondition)}
                </div>
                {(customer.taxId || customer.dni) && (
                  <div className="text-[10px] font-mono text-slate-500">
                    {customer.taxId ? `CUIT ${customer.taxId}` : `DNI ${customer.dni}`}
                  </div>
                )}
              </td>
              <td className="py-1.5 px-2">
                <a
                  href={`mailto:${customer.email}`}
                  className="text-blue-700 underline"
                >
                  {customer.email}
                </a>
              </td>
              <td className="py-1.5 px-2 text-center">
                <CustomerDiscountBadge customer={customer} variant="desktop" />
              </td>
              <td className="py-1.5 px-2 text-[11px] text-slate-700">
                {formatCustomerCaptureDate(customer)}
              </td>
              <td className="py-1.5 px-2 font-semibold">
                {customer.branch || userBranch}
              </td>
              {canSell && (
                <td className="py-1.5 px-2 text-center">
                  <button
                    type="button"
                    onClick={() => onSelectCustomerForSale(customer)}
                    className="justi-btn-primary py-0.5 px-2 text-[11px]"
                  >
                    Facturar en Caja
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
