import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { InventoryStats } from '../hooks/useInventoryState';

interface InventoryStatsBannerProps {
  stats: InventoryStats;
  onlyLowStock: boolean;
  onToggleOnlyLowStock: () => void;
}

export const InventoryStatsBanner: React.FC<InventoryStatsBannerProps> = ({
  stats,
  onlyLowStock,
  onToggleOnlyLowStock,
}) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
      <div className="rounded-lg border border-[#9CC2E5] dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-xs">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          Artículos Activos
        </p>
        <p className="text-xl font-black text-[#1B5E91] dark:text-sky-300 font-mono">
          {stats.totalSkus}
        </p>
        <p className="text-[10px] text-slate-500">
          {stats.totalUnits.toLocaleString('es-AR')} unidades totales
        </p>
      </div>

      <button
        type="button"
        onClick={onToggleOnlyLowStock}
        className={`text-left rounded-lg border p-3 shadow-xs transition ${
          onlyLowStock
            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 ring-2 ring-amber-400/50'
            : 'border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-800 hover:bg-amber-50/60'
        }`}
      >
        <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1">
          <AlertTriangle className="h-3.5 w-3.5" /> Alertas Stock Bajo
        </p>
        <p className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">
          {stats.lowStockCount}
        </p>
        <p className="text-[10px] text-slate-500 dark:text-slate-400">
          {onlyLowStock
            ? 'Filtro activo (clic para ver todos)'
            : 'Clic para filtrar'}
        </p>
      </button>

      <div className="rounded-lg border border-red-300 dark:border-red-900 bg-white dark:bg-slate-800 p-3 shadow-xs">
        <p className="text-[11px] font-bold text-red-700 dark:text-red-400">
          Sin Stock (0 u.)
        </p>
        <p className="text-xl font-black text-red-600 dark:text-red-400 font-mono">
          {stats.outOfStockCount}
        </p>
        <p className="text-[10px] text-slate-500">
          Requieren reposición inmediata
        </p>
      </div>

      <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-800 p-3 shadow-xs">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          Valuación Estimada
        </p>
        <p className="text-xl font-black text-emerald-700 dark:text-emerald-400 font-mono">
          ${Math.round(stats.totalValuationPesos).toLocaleString('es-AR')}
        </p>
        <p className="text-[10px] text-slate-500">Costo / lista en stock</p>
      </div>
    </div>
  );
};
