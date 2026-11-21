import React from 'react';
import { TesoreriaTab } from '../../../types/domain.types';

interface TreasuryTabsBarProps {
  canOperateCash: boolean;
  activeTab: TesoreriaTab;
  onSelectTab: (tab: TesoreriaTab) => void;
}

const TREASURY_TABS: { id: TesoreriaTab; label: string }[] = [
  { id: 'CAJAS', label: 'Cajas (Consulta)' },
  { id: 'ABRIR_CAJA', label: 'Abrir Nueva Caja' },
  { id: 'OPERACION_CAJA', label: 'Operación de Caja' },
  { id: 'NUEVO_GASTO', label: 'Nuevo Gasto' },
];

export const TreasuryTabsBar: React.FC<TreasuryTabsBarProps> = ({
  canOperateCash,
  activeTab,
  onSelectTab,
}) => {
  if (!canOperateCash) {
    return (
      <div className="bg-[#DCEAF7] border-b border-[#9CC2E5] px-4 py-2 text-xs font-semibold text-[#1B5E91]">
        Modo Supervisión y Auditoría Contable (Solo Lectura) — Las operaciones de caja son exclusivas de los cajeros.
      </div>
    );
  }

  return (
    <div className="bg-[#DCEAF7] border-b border-[#9CC2E5] p-2 sm:px-3 sm:py-1.5 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 text-xs">
      {TREASURY_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onSelectTab(tab.id)}
          className={`justi-btn-primary py-2 sm:py-1 ${
            activeTab === tab.id ? 'ring-2 ring-[#1B5E91] font-bold' : ''
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};
