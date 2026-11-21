import React, { useMemo, useState } from 'react';
import { BranchType, CashRegisterRecord } from '../../../types/domain.types';
import { CajasDesktopTable } from './CajasDesktopTable';
import { CajasFilterBar } from './CajasFilterBar';
import { CajasMobileCards } from './CajasMobileCards';

interface CajasListTabProps {
  registers: CashRegisterRecord[];
  effectiveBranch: BranchType;
  selectedBranch: BranchType;
  setSelectedBranch: (branch: BranchType) => void;
  isBranchLocked: boolean;
  canOperateCash: boolean;
  canCloseRegisters: boolean;
  onNavigateOpenCaja: () => void;
  onOpenCloseModal: (reg: CashRegisterRecord) => void;
  onViewSummaryModal: (reg: CashRegisterRecord) => void;
  feedback?: string | null;
}

export const CajasListTab: React.FC<CajasListTabProps> = ({
  registers,
  effectiveBranch,
  setSelectedBranch,
  isBranchLocked,
  canOperateCash,
  canCloseRegisters,
  onNavigateOpenCaja,
  onOpenCloseModal,
  onViewSummaryModal,
  feedback,
}) => {
  const [filterUser, setFilterUser] = useState<string>('(todos)');
  const [filterBoxType, setFilterBoxType] = useState<string>('(todos)');
  const [filterStatus, setFilterStatus] = useState<string>('(todos)');

  const availableUsers = useMemo(() => {
    const set = new Set(registers.map((r) => r.userFullName).filter(Boolean));
    return Array.from(set);
  }, [registers]);

  const filteredRegisters = useMemo(() => {
    return registers.filter((r) => {
      if (effectiveBranch && r.branch !== effectiveBranch) return false;
      if (filterUser !== '(todos)' && r.userFullName !== filterUser) return false;
      if (filterBoxType !== '(todos)' && r.boxType !== filterBoxType) return false;
      if (filterStatus === 'Abierta' && r.status !== 'ABIERTA') return false;
      if (filterStatus === 'Cerrada' && r.status !== 'CERRADA') return false;
      return true;
    });
  }, [registers, effectiveBranch, filterUser, filterBoxType, filterStatus]);

  return (
    <>
      <div className="justi-title-strip">
        {canOperateCash ? 'Cajas' : 'Auditoría de Cajas (Solo Lectura)'}
      </div>
      <div className="p-2.5 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {feedback && <div className="justi-alert-success">{feedback}</div>}

        <CajasFilterBar
          availableUsers={availableUsers}
          filterUser={filterUser}
          onChangeFilterUser={setFilterUser}
          effectiveBranch={effectiveBranch}
          isBranchLocked={isBranchLocked}
          onChangeBranch={setSelectedBranch}
          filterBoxType={filterBoxType}
          onChangeFilterBoxType={setFilterBoxType}
          filterStatus={filterStatus}
          onChangeFilterStatus={setFilterStatus}
          canOperateCash={canOperateCash}
          onNavigateOpenCaja={onNavigateOpenCaja}
        />

        <CajasMobileCards
          registers={filteredRegisters}
          canCloseRegisters={canCloseRegisters}
          onOpenCloseModal={onOpenCloseModal}
          onViewSummaryModal={onViewSummaryModal}
        />

        <CajasDesktopTable
          registers={filteredRegisters}
          effectiveBranch={effectiveBranch}
          canCloseRegisters={canCloseRegisters}
          onOpenCloseModal={onOpenCloseModal}
          onViewSummaryModal={onViewSummaryModal}
        />
      </div>
    </>
  );
};
