import React from 'react';
import { Building2, Calendar, Clock, LineChart } from 'lucide-react';
import {
  BiActiveTab,
  BiBranchFilter,
  BiTimeRange,
} from '../hooks/useBiDashboard';

interface BiFilterBarProps {
  activeTab: BiActiveTab;
  onChangeTab: (tab: BiActiveTab) => void;
  openRegistersCount: number;
  timeRange: BiTimeRange;
  onChangeTimeRange: (range: BiTimeRange) => void;
  branchFilter: BiBranchFilter;
  onChangeBranchFilter: (branch: BiBranchFilter) => void;
}

const TIME_RANGE_OPTIONS: { value: BiTimeRange; label: string }[] = [
  { value: 'today', label: 'Hoy' },
  { value: '7d', label: '7 Días' },
  { value: '30d', label: '30 Días' },
  { value: 'all', label: 'Histórico' },
];

const BRANCH_OPTIONS: {
  value: BiBranchFilter;
  label: string;
  activeClass: string;
}[] = [
  { value: 'ALL', label: 'Todas', activeClass: 'bg-[#1B5E91] text-white' },
  {
    value: 'LOCALES',
    label: 'LOCALES',
    activeClass: 'bg-[#1B5E91] text-white',
  },
  {
    value: 'CARRERAS',
    label: 'CARRERAS',
    activeClass: 'bg-purple-700 text-white',
  },
];

export const BiFilterBar: React.FC<BiFilterBarProps> = ({
  activeTab,
  onChangeTab,
  openRegistersCount,
  timeRange,
  onChangeTimeRange,
  branchFilter,
  onChangeBranchFilter,
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-[#9CC2E5] dark:border-slate-700 rounded-sm p-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
      {/* Pestañas de Vista */}
      <div className="flex items-center bg-[#EBF4FC] dark:bg-slate-900 rounded p-1 border border-[#B8D7F5] dark:border-slate-700">
        <button
          type="button"
          onClick={() => onChangeTab('BI')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded transition ${
            activeTab === 'BI'
              ? 'bg-[#1B5E91] text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:text-[#1B5E91]'
          }`}
        >
          <LineChart className="h-3.5 w-3.5" />
          Inteligencia de Negocios (BI)
        </button>
        <button
          type="button"
          onClick={() => onChangeTab('SUPERVISION')}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded transition ${
            activeTab === 'SUPERVISION'
              ? 'bg-[#1B5E91] text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:text-[#1B5E91]'
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          Cajas Activas & Egresos ({openRegistersCount})
        </button>
      </div>

      {/* Filtros de Rango Temporal y Sucursal (solo para BI) */}
      {activeTab === 'BI' && (
        <div className="flex flex-wrap items-center gap-2">
          {/* Selector de Rango */}
          <div className="flex items-center gap-1 bg-[#F5FAFF] dark:bg-slate-900 rounded border border-[#CBD5E1] dark:border-slate-700 p-0.5 text-xs">
            <span className="px-1.5 text-slate-500 flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
            </span>
            {TIME_RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeTimeRange(opt.value)}
                className={`px-2 py-0.5 rounded font-bold transition ${
                  timeRange === opt.value
                    ? 'bg-[#1B5E91] text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Selector de Sucursal */}
          <div className="flex items-center gap-1 bg-[#F5FAFF] dark:bg-slate-900 rounded border border-[#CBD5E1] dark:border-slate-700 p-0.5 text-xs">
            <span className="px-1.5 text-slate-500 flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
            </span>
            {BRANCH_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeBranchFilter(opt.value)}
                className={`px-2 py-0.5 rounded font-bold transition ${
                  branchFilter === opt.value
                    ? opt.activeClass
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
