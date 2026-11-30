import React from 'react';
import { Lock } from 'lucide-react';
import { TesoreriaTab } from '../../../types/domain.types';

interface TreasuryTabsBarProps {
  canOperateCash: boolean;
  canOpenNewRegister?: boolean;
  hasOpenRegister?: boolean;
  onCloseActiveRegister?: () => void;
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
  canOpenNewRegister = true,
  hasOpenRegister = false,
  onCloseActiveRegister,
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

  const visibleTabs = TREASURY_TABS.filter(
    (tab) => canOpenNewRegister || tab.id !== 'ABRIR_CAJA',
  );

  return (
    <div className="bg-[#DCEAF7] border-b border-[#9CC2E5] p-2 sm:px-3 sm:py-1.5 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 text-xs">
      {visibleTabs.map((tab) => (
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

      {hasOpenRegister && onCloseActiveRegister && (
        <button
          type="button"
          onClick={onCloseActiveRegister}
          className="col-span-2 sm:col-span-1 sm:ml-auto bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold py-2 sm:py-1 px-3 rounded shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95"
          title="Arqueo preliminar y cierre de turno de caja"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Cerrar Mi Caja (Arqueo)</span>
        </button>
      )}
    </div>
  );
};
