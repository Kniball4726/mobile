import React from 'react';
import { Building2, FileText, Layers, ShieldAlert } from 'lucide-react';
import { MasterTab } from '../../../types/domain.types';

interface MasterTabsBarProps {
  currentTab: MasterTab;
  auditLogsCount: number;
  onChangeTab: (tab: MasterTab) => void;
}

export const MasterTabsBar: React.FC<MasterTabsBarProps> = ({
  currentTab,
  auditLogsCount,
  onChangeTab,
}) => {
  const tabs: Array<{
    id: MasterTab;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'EMPRESAS',
      label: 'Empresas & Marca',
      icon: <Building2 className="h-4 w-4 text-blue-500 dark:text-sky-300" />,
    },
    {
      id: 'INTEGRACIONES',
      label: 'Integraciones (MP / AFIP)',
      icon: <Layers className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />,
    },
    {
      id: 'SEGURIDAD',
      label: 'Seguridad & APIs',
      icon: <ShieldAlert className="h-4 w-4 text-amber-500 dark:text-amber-400" />,
    },
    {
      id: 'AUDITORIA',
      label: `Bitácora de Auditoría (${auditLogsCount})`,
      icon: <FileText className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />,
    },
  ];

  return (
    <div className="bg-[#DCEAF7] dark:bg-slate-800 border-b border-[#9CC2E5] dark:border-slate-700 p-2 sm:px-4 sm:py-2">
      <div className="max-w-[1440px] mx-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded font-bold transition shadow-xs ${
                isActive
                  ? 'bg-[#1B5E91] text-white ring-2 ring-[#1B5E91] dark:ring-sky-400 font-extrabold'
                  : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-[#EBF4FC] dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
