import React from 'react';
import { Lock } from 'lucide-react';
import { BranchType } from '../../../types/domain.types';

interface CajasFilterBarProps {
  availableUsers: string[];
  filterUser: string;
  onChangeFilterUser: (val: string) => void;
  effectiveBranch: BranchType;
  isBranchLocked: boolean;
  onChangeBranch: (branch: BranchType) => void;
  filterBoxType: string;
  onChangeFilterBoxType: (val: string) => void;
  filterStatus: string;
  onChangeFilterStatus: (val: string) => void;
  fromDate: string;
  onChangeFromDate: (val: string) => void;
  toDate: string;
  onChangeToDate: (val: string) => void;
  onClearDates: () => void;
  canOperateCash: boolean;
  canOpenNewRegister?: boolean;
  hasOpenRegister?: boolean;
  onCloseActiveRegister?: () => void;
  onNavigateOpenCaja: () => void;
}

export const CajasFilterBar: React.FC<CajasFilterBarProps> = ({
  availableUsers,
  filterUser,
  onChangeFilterUser,
  effectiveBranch,
  isBranchLocked,
  onChangeBranch,
  filterBoxType,
  onChangeFilterBoxType,
  filterStatus,
  onChangeFilterStatus,
  fromDate,
  onChangeFromDate,
  toDate,
  onChangeToDate,
  onClearDates,
  canOperateCash,
  canOpenNewRegister = true,
  hasOpenRegister = false,
  onCloseActiveRegister,
  onNavigateOpenCaja,
}) => {
  return (
    <div className="justi-filter-bar flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-sm">
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 text-[11px]">
        <label className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-slate-700 dark:text-slate-300">
          <span>Usuario:</span>
          <select
            value={filterUser}
            onChange={(e) => onChangeFilterUser(e.target.value)}
            className="rounded border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-1 sm:py-0.5 text-xs sm:text-[11px] text-slate-800 dark:text-slate-100 outline-none"
          >
            <option value="(todos)">(todos)</option>
            {availableUsers.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-slate-700 dark:text-slate-300">
          <span>Sucursal:</span>
          <select
            value={effectiveBranch}
            disabled={isBranchLocked}
            onChange={(e) => onChangeBranch(e.target.value as BranchType)}
            className="rounded border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-1 sm:py-0.5 text-xs sm:text-[11px] font-bold text-slate-800 dark:text-slate-100 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:cursor-not-allowed outline-none"
          >
            <option value="LOCALES">LOCALES</option>
            <option value="CARRERAS">CARRERAS</option>
          </select>
        </label>
        <label className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-slate-700 dark:text-slate-300">
          <span>Tipo Caja:</span>
          <select
            value={filterBoxType}
            onChange={(e) => onChangeFilterBoxType(e.target.value)}
            className="rounded border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-1 sm:py-0.5 text-xs sm:text-[11px] text-slate-800 dark:text-slate-100 outline-none"
          >
            <option value="(todos)">(todos)</option>
            <option value="Ventas Sucursal">Ventas Sucursal</option>
            <option value="Caja Consolidada">Caja Consolidada</option>
          </select>
        </label>
        <label className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-slate-700 dark:text-slate-300">
          <span>Estado:</span>
          <select
            value={filterStatus}
            onChange={(e) => onChangeFilterStatus(e.target.value)}
            className="rounded border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-1 sm:py-0.5 text-xs sm:text-[11px] text-slate-800 dark:text-slate-100 outline-none"
          >
            <option value="(todos)">(todos)</option>
            <option value="Abierta">Abierta</option>
            <option value="Cerrada">Cerrada</option>
          </select>
        </label>
        <label className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-slate-700 dark:text-slate-300">
          <span>Desde:</span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => onChangeFromDate(e.target.value)}
            className="rounded border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-1 sm:py-0.5 text-xs sm:text-[11px] text-slate-800 dark:text-slate-100 outline-none"
          />
        </label>
        <label className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-slate-700 dark:text-slate-300">
          <span>Hasta:</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => onChangeToDate(e.target.value)}
            className="rounded border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-1 sm:py-0.5 text-xs sm:text-[11px] text-slate-800 dark:text-slate-100 outline-none"
          />
        </label>
        {(fromDate || toDate) && (
          <button
            type="button"
            onClick={onClearDates}
            className="rounded border border-slate-400 bg-white px-2 py-1 sm:py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
          >
            Limpiar fechas
          </button>
        )}
      </div>

      {canOperateCash && canOpenNewRegister && (
        <button
          type="button"
          onClick={onNavigateOpenCaja}
          className="justi-btn-primary w-full sm:w-auto py-2 sm:py-1 font-bold"
        >
          Abrir Nueva Caja
        </button>
      )}

      {canOperateCash && hasOpenRegister && onCloseActiveRegister && (
        <button
          type="button"
          onClick={onCloseActiveRegister}
          className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white w-full sm:w-auto py-2 sm:py-1 px-3 font-bold rounded shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95"
          title="Cerrar turno de caja y realizar arqueo"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Cerrar Mi Caja (Arqueo)</span>
        </button>
      )}
    </div>
  );
};
