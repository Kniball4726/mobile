import React, { useMemo, useState } from 'react';
import { JustiFooter } from '../../components/JustiFooter';
import {
  BranchType,
  CashOperationRecord,
  CashRegisterRecord,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { AbrirCajaTab } from './components/AbrirCajaTab';
import { ArqueoCierreModal } from './components/ArqueoCierreModal';
import { CajasListTab } from './components/CajasListTab';
import { NuevoGastoTab } from './components/NuevoGastoTab';
import { OperacionCajaTab } from './components/OperacionCajaTab';
import { TreasuryTabsBar } from './components/TreasuryTabsBar';
import { useRegisterClosureModal } from './hooks/useRegisterClosureModal';
import { useTreasuryForms } from './hooks/useTreasuryForms';

interface TesoreriaViewProps {
  token?: string;
  user: UserProfile;
  activeTab: TesoreriaTab;
  onChangeTab: (tab: TesoreriaTab) => void;
  registers: CashRegisterRecord[];
  operations: CashOperationRecord[];
  onOpenRegister: (
    boxType: 'Ventas Sucursal' | 'Caja Consolidada',
    observations: string,
  ) => void;
  onCloseRegister: (
    id: string,
    payload?: { declaredCash?: number; observations?: string },
  ) => Promise<void> | void;
  onRegisterOperation: (
    op: Omit<CashOperationRecord, 'id' | 'createdAt'>,
  ) => void;
  autoOpenCloseRegisterId?: string | null;
  onClearAutoOpenClose?: () => void;
}

export const TesoreriaView: React.FC<TesoreriaViewProps> = ({
  token,
  user,
  activeTab,
  onChangeTab,
  registers,
  operations: _operations,
  onOpenRegister,
  onCloseRegister,
  onRegisterOperation,
  autoOpenCloseRegisterId,
  onClearAutoOpenClose,
}) => {
  const assignedBranch: BranchType = user.branch || 'LOCALES';
  const isBranchLocked = user.role !== 'ADMIN' && user.role !== 'MASTER';
  const canOperateCash = user.role === 'CASHIER' || user.role === 'MASTER';
  const canCloseRegisters =
    user.role === 'CASHIER' ||
    user.role === 'ADMIN' ||
    user.role === 'MASTER';
  const [selectedBranch, setSelectedBranch] =
    useState<BranchType>(assignedBranch);
  const effectiveBranch: BranchType = isBranchLocked
    ? assignedBranch
    : selectedBranch;
  const [feedback, setFeedback] = useState<string | null>(null);

  const forms = useTreasuryForms({
    effectiveBranch,
    onOpenRegister,
    onRegisterOperation,
    onChangeTab,
    onFeedback: setFeedback,
  });

  const closureModal = useRegisterClosureModal({
    token,
    registers,
    autoOpenCloseRegisterId,
    onClearAutoOpenClose,
    onCloseRegister,
    onFeedback: setFeedback,
  });

  const openRegisters = useMemo(
    () => registers.filter((r) => r.status === 'ABIERTA'),
    [registers],
  );

  const activeUserRegister = useMemo(() => {
    return (
      registers.find((r) => {
        if (r.status !== 'ABIERTA' || r.boxType !== 'Ventas Sucursal') {
          return false;
        }
        if (user.role === 'CASHIER') {
          const matchesId = Boolean(
            r.userId && user.id && String(r.userId) === String(user.id),
          );
          const matchesName = Boolean(
            r.userFullName &&
              user.fullName &&
              r.userFullName.trim().toLowerCase() ===
                user.fullName.trim().toLowerCase(),
          );
          return matchesId || matchesName;
        }
        return true;
      }) || null
    );
  }, [registers, user]);

  const hasUserOpenRegister = Boolean(activeUserRegister);
  const canOpenNewRegister = canOperateCash && !hasUserOpenRegister;

  const handleCloseActiveRegister = React.useCallback(() => {
    if (activeUserRegister) {
      closureModal.handleOpenCloseModal(activeUserRegister);
    }
  }, [activeUserRegister, closureModal]);

  React.useEffect(() => {
    if (hasUserOpenRegister && activeTab === 'ABRIR_CAJA') {
      setFeedback(
        'Ya cuentas con una caja abierta. No es posible abrir otra caja hasta que cierres y arquees tu caja actual.',
      );
      onChangeTab('CAJAS');
    }
  }, [hasUserOpenRegister, activeTab, onChangeTab]);

  const branchProps = {
    effectiveBranch,
    selectedBranch,
    setSelectedBranch,
    isBranchLocked,
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] pb-24 sm:pb-4">
      <TreasuryTabsBar
        canOperateCash={canOperateCash}
        canOpenNewRegister={canOpenNewRegister}
        hasOpenRegister={hasUserOpenRegister}
        onCloseActiveRegister={handleCloseActiveRegister}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setFeedback(null);
          onChangeTab(tab);
        }}
      />

      {(activeTab === 'CAJAS' || !canOperateCash) && (
        <CajasListTab
          {...branchProps}
          token={token}
          registers={registers}
          canOperateCash={canOperateCash}
          canOpenNewRegister={canOpenNewRegister}
          hasOpenRegister={hasUserOpenRegister}
          onCloseActiveRegister={handleCloseActiveRegister}
          canCloseRegisters={canCloseRegisters}
          onNavigateOpenCaja={() => onChangeTab('ABRIR_CAJA')}
          onOpenCloseModal={closureModal.handleOpenCloseModal}
          onViewSummaryModal={closureModal.handleViewSummaryModal}
          feedback={feedback}
        />
      )}

      {activeTab === 'ABRIR_CAJA' && (
        <AbrirCajaTab
          {...branchProps}
          {...forms.openCajaProps}
          user={user}
          hasOpenRegister={hasUserOpenRegister}
          onCancel={() => onChangeTab('CAJAS')}
        />
      )}

      {activeTab === 'OPERACION_CAJA' && (
        <OperacionCajaTab
          {...forms.operationProps}
          onCancel={() => onChangeTab('CAJAS')}
          feedback={feedback}
        />
      )}

      {activeTab === 'NUEVO_GASTO' && (
        <NuevoGastoTab
          {...branchProps}
          {...forms.expenseProps}
          openRegisters={openRegisters}
          onCancel={() => onChangeTab('CAJAS')}
          feedback={feedback}
        />
      )}

      <ArqueoCierreModal {...closureModal.modalProps} />

      <JustiFooter className="mt-8" />
    </div>
  );
};
