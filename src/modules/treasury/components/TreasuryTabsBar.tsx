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
      <div className="border-b border-[var(--justi-border)] bg-[var(--justi-surface-muted)] px-4 py-2 text-xs font-semibold text-[var(--justi-ink)]">
        Modo Supervisión y Auditoría Contable (Solo Lectura) — Las operaciones de caja son exclusivas de los cajeros.
      </div>
    );
  }

  const visibleTabs = TREASURY_TABS.filter(
    (tab) => canOpenNewRegister || tab.id !== 'ABRIR_CAJA',
  );

  return (
    <div className="grid grid-cols-2 items-center gap-1.5 border-b border-[var(--justi-border)] bg-[var(--justi-surface-muted)] p-2 text-xs sm:flex sm:flex-wrap sm:px-3 sm:py-1.5">
      {visibleTabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onSelectTab(tab.id)}
          aria-pressed={activeTab === tab.id}
          className={`justi-btn-primary py-2 sm:py-1 ${
            activeTab === tab.id ? 'ring-2 ring-[var(--justi-focus)] font-bold' : ''
          }`}
        >
          {tab.label}
        </button>
      ))}

      {hasOpenRegister && onCloseActiveRegister && (
        <button
          type="button"
          onClick={onCloseActiveRegister}
          className="justi-btn-danger col-span-2 gap-1.5 shadow-xs transition active:scale-95 sm:col-span-1 sm:ml-auto sm:py-1"
          title="Arqueo preliminar y cierre de turno de caja"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>Cerrar Mi Caja (Arqueo)</span>
        </button>
      )}
    </div>
  );
};
