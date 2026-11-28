import React from 'react';
import { Pencil, Search } from 'lucide-react';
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
  onOpenEditDiscount: (cust: CustomerItem) => void;
  onSelectCustomerForSale: (cust: CustomerItem) => void;
}

export const CustomerDesktopTable: React.FC<CustomerDesktopTableProps> = ({
  customers,
  canSell,
  userBranch,
  onOpenEditDiscount,
  onSelectCustomerForSale,
}) => {
  return (
    <div className="hidden md:block overflow-x-auto border border-[#80AED8] bg-white">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
            <th className="py-2 px-2 w-20 text-center">Acciones</th>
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
                      className="rounded border border-[#80AED8] bg-[#E8F2FC] p-1 text-[#1B5E91] hover:bg-[#CBE3FA]"
                    >
                      <Search className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenEditDiscount(customer)}
                    title="Editar % de Descuento CRM"
                    className="rounded border border-[#80AED8] bg-[#E8F2FC] p-1 text-[#1B5E91] hover:bg-[#CBE3FA]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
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
