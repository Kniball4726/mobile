import React from 'react';
import { BranchType, CustomerItem } from '../../../types/domain.types';
import { CustomerDesktopTable } from './CustomerDesktopTable';
import { CustomerMobileCards } from './CustomerMobileCards';

interface CustomerListProps {
  customers: CustomerItem[];
  visibleCustomers: CustomerItem[];
  pageSize: number;
  setPageSize: (val: number) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  loading: boolean;
  canSell: boolean;
  userBranch: BranchType;
  onOpenEditDiscount: (cust: CustomerItem) => void;
  onSelectCustomerForSale: (cust: CustomerItem) => void;
}

export const CustomerList: React.FC<CustomerListProps> = ({
  customers,
  visibleCustomers,
  pageSize,
  setPageSize,
  searchQuery,
  setSearchQuery,
  loading,
  canSell,
  userBranch,
  onOpenEditDiscount,
  onSelectCustomerForSale,
}) => {
  return (
    <>
      {/* Barra Azul de Tabla (#4E8EC2) */}
      <div className="bg-[#4E8EC2] px-3 py-2 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs rounded-t-sm">
        <div className="flex items-center justify-between sm:justify-start gap-1.5">
          <span>Ver</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="rounded border border-slate-300 bg-white px-2 py-0.5 text-xs text-slate-800"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span>registros por página</span>
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          <span className="shrink-0">Buscar:</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Nombre o email del cliente..."
            className="w-full sm:w-64 rounded border border-slate-300 bg-white px-2.5 py-1.5 sm:py-1 text-sm sm:text-xs text-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <CustomerMobileCards
        customers={visibleCustomers}
        loading={loading}
        canSell={canSell}
        userBranch={userBranch}
        onOpenEditDiscount={onOpenEditDiscount}
        onSelectCustomerForSale={onSelectCustomerForSale}
      />

      <CustomerDesktopTable
        customers={visibleCustomers}
        canSell={canSell}
        userBranch={userBranch}
        onOpenEditDiscount={onOpenEditDiscount}
        onSelectCustomerForSale={onSelectCustomerForSale}
      />

      {/* Barra Inferior de Paginación Azul (#4E8EC2) */}
      <div className="bg-[#4E8EC2] px-3 py-2 text-white flex flex-wrap items-center justify-between gap-2 text-xs rounded-b-sm">
        <span>
          1 a {visibleCustomers.length} de {customers.length} registros
        </span>
        <div className="flex items-center gap-1">
          <span className="rounded bg-white/20 px-2 py-0.5 text-[11px]">
            Anterior
          </span>
          <span className="rounded bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1B5E91]">
            1
          </span>
          <span className="rounded bg-white/20 px-2 py-0.5 text-[11px]">
            Siguiente
          </span>
        </div>
      </div>
    </>
  );
};
