import React from 'react';
import { BranchType, CustomerItem } from '../../../types/domain.types';
import { CustomerDesktopTable } from './CustomerDesktopTable';
import { CustomerMobileCards } from './CustomerMobileCards';

interface CustomerListProps {
  customers: CustomerItem[];
  visibleCustomers: CustomerItem[];
  pageSize: number;
  setPageSize: (val: number) => void;
  currentPage: number;
  hasNextPage: boolean;
  onPageChange: (nextPage: number) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  loading: boolean;
  canSell: boolean;
  userBranch: BranchType;
  onOpenEditCustomer: (cust: CustomerItem) => void;
  onOpenEditDiscount: (cust: CustomerItem) => void;
  onDeleteCustomer: (cust: CustomerItem) => void;
  onSelectCustomerForSale: (cust: CustomerItem) => void;
}

export const CustomerList: React.FC<CustomerListProps> = ({
  customers,
  visibleCustomers,
  pageSize,
  setPageSize,
  currentPage,
  hasNextPage,
  onPageChange,
  searchQuery,
  setSearchQuery,
  loading,
  canSell,
  userBranch,
  onOpenEditCustomer,
  onOpenEditDiscount,
  onDeleteCustomer,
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
          <label className="shrink-0" htmlFor="customer-search">
            Buscar:
          </label>
          <input
            id="customer-search"
            name="customerSearch"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoComplete="off"
            placeholder="Nombre, email, DNI o CUIT..."
            className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:outline-none sm:w-64 sm:py-1 sm:text-sm"
          />
        </div>
      </div>

      <CustomerMobileCards
        customers={visibleCustomers}
        loading={loading}
        canSell={canSell}
        userBranch={userBranch}
        onOpenEditCustomer={onOpenEditCustomer}
        onOpenEditDiscount={onOpenEditDiscount}
        onDeleteCustomer={onDeleteCustomer}
        onSelectCustomerForSale={onSelectCustomerForSale}
      />

      <CustomerDesktopTable
        customers={visibleCustomers}
        canSell={canSell}
        userBranch={userBranch}
        onOpenEditCustomer={onOpenEditCustomer}
        onOpenEditDiscount={onOpenEditDiscount}
        onDeleteCustomer={onDeleteCustomer}
        onSelectCustomerForSale={onSelectCustomerForSale}
      />

      {/* Barra Inferior de Paginación Azul (#4E8EC2) */}
      <div className="bg-[#4E8EC2] dark:bg-slate-800 px-3 py-2 text-white flex flex-wrap items-center justify-between gap-2 text-xs rounded-b-sm">
        <span>
          Página {currentPage} · {visibleCustomers.length} de {customers.length} registro(s) cargados
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage <= 1 || loading}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            className="rounded bg-white/20 px-2 py-0.5 text-[11px] font-semibold hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          <span className="rounded bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1B5E91]">
            {currentPage}
          </span>
          <button
            type="button"
            disabled={!hasNextPage || loading}
            onClick={() => onPageChange(currentPage + 1)}
            className="rounded bg-white/20 px-2 py-0.5 text-[11px] font-semibold hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </div>
      </div>
    </>
  );
};
