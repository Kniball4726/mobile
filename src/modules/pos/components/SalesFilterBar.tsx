import React from 'react';
import { FileSpreadsheet, RefreshCw, UserCheck } from 'lucide-react';
import { UserRecord } from '../../../types/domain.types';

interface SalesFilterBarProps {
  isAdminOrMaster: boolean;
  sellers: UserRecord[];
  selectedCashierId: string;
  onSelectCashier: (id: string) => void;
  activeRegisterOnly: boolean;
  onChangeActiveRegisterOnly: (val: boolean) => void;
  fromDate: string;
  onFromDateChange: (val: string) => void;
  toDate: string;
  onToDateChange: (val: string) => void;
  onClearDates: () => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  loading: boolean;
  onRefresh: () => void;
  onExportCsv: () => void;
}

export const SalesFilterBar: React.FC<SalesFilterBarProps> = ({
  isAdminOrMaster,
  sellers,
  selectedCashierId,
  onSelectCashier,
  activeRegisterOnly,
  onChangeActiveRegisterOnly,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  onClearDates,
  searchQuery,
  onSearchChange,
  loading,
  onRefresh,
  onExportCsv,
}) => {
  return (
    <div className="justi-filter-bar flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 rounded-sm">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {isAdminOrMaster && (
          <label className="flex flex-col sm:flex-row sm:items-center gap-1 w-full sm:w-auto">
            <span className="font-bold flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5" />
              Filtrar por Vendedor:
            </span>
            <select
              name="sales-cashier-filter"
              autoComplete="off"
              value={selectedCashierId}
              onChange={(e) => onSelectCashier(e.target.value)}
              className="rounded border border-slate-400 bg-white dark:bg-slate-800 px-2 py-1 text-xs font-bold text-[#1B5E91] dark:text-sky-300"
            >
              <option value="">(Todos los Vendedores)</option>
              {sellers.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.fullName} — Sucursal: {s.branch || 'LOCALES'}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="inline-flex rounded border border-slate-400 bg-white dark:bg-slate-800 p-0.5 text-xs shadow-xs">
          <button
            type="button"
            onClick={() => onChangeActiveRegisterOnly(true)}
            aria-pressed={activeRegisterOnly}
            className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              activeRegisterOnly
                ? 'bg-[#1B5E91] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Caja Activa (Turno)
          </button>
          <button
            type="button"
            onClick={() => onChangeActiveRegisterOnly(false)}
            aria-pressed={!activeRegisterOnly}
            className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors motion-reduce:transition-none ${
              !activeRegisterOnly
                ? 'bg-[#1B5E91] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Historial Completo
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <label className="flex items-center gap-1">
            <span className="font-semibold">Desde:</span>
            <input
              name="sales-from-date"
              type="date"
              autoComplete="off"
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
              className="rounded border border-slate-400 bg-white dark:bg-slate-800 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="flex items-center gap-1">
            <span className="font-semibold">Hasta:</span>
            <input
              name="sales-to-date"
              type="date"
              autoComplete="off"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              className="rounded border border-slate-400 bg-white dark:bg-slate-800 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
            />
          </label>
          {(fromDate || toDate) && (
            <button
              type="button"
              onClick={onClearDates}
              className="rounded border border-slate-400 bg-white dark:bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              Limpiar
            </button>
          )}
        </div>

        <label
          htmlFor="sales-search"
          className="flex items-center gap-1.5 w-full sm:w-auto"
        >
          <span className="font-semibold">Buscar:</span>
          <input
            id="sales-search"
            name="sales-search"
            type="text"
            value={searchQuery}
            autoComplete="off"
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Nº Comprobante, vendedor o cliente…"
            className="w-full sm:w-56 rounded border border-slate-400 bg-white dark:bg-slate-800 px-2.5 py-1 text-xs text-slate-900 dark:text-slate-100"
          />
        </label>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-busy={loading}
          onClick={onRefresh}
          className="justi-btn-primary py-1.5 px-3"
        >
          <RefreshCw
            aria-hidden="true"
            className={`mr-1 h-3.5 w-3.5 ${loading ? 'animate-spin motion-reduce:animate-none' : ''}`}
          />
          <span aria-live="polite">
            {loading ? 'Actualizando…' : 'Actualizar'}
          </span>
        </button>
        <button
          type="button"
          onClick={onExportCsv}
          className="justi-btn-primary py-1.5 px-3 font-bold"
        >
          <FileSpreadsheet className="mr-1 h-3.5 w-3.5" />
          Exportar Excel
        </button>
      </div>
    </div>
  );
};
