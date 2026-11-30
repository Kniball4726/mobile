import React, { useEffect, useMemo, useState } from 'react';
import { TreasuryApi } from '../../../services/api.service';
import { BranchType, CashRegisterRecord } from '../../../types/domain.types';
import { CajasDesktopTable } from './CajasDesktopTable';
import { CajasFilterBar } from './CajasFilterBar';
import { CajasMobileCards } from './CajasMobileCards';

const PAGE_SIZE = 25;

interface CajasListTabProps {
  token?: string;
  registers: CashRegisterRecord[];
  effectiveBranch: BranchType;
  selectedBranch: BranchType;
  setSelectedBranch: (branch: BranchType) => void;
  isBranchLocked: boolean;
  canOperateCash: boolean;
  canOpenNewRegister?: boolean;
  hasOpenRegister?: boolean;
  onCloseActiveRegister?: () => void;
  canCloseRegisters: boolean;
  onNavigateOpenCaja: () => void;
  onOpenCloseModal: (reg: CashRegisterRecord) => void;
  onViewSummaryModal: (reg: CashRegisterRecord) => void;
  feedback?: string | null;
}

export const CajasListTab: React.FC<CajasListTabProps> = ({
  token,
  registers,
  effectiveBranch,
  setSelectedBranch,
  isBranchLocked,
  canOperateCash,
  canOpenNewRegister = true,
  hasOpenRegister = false,
  onCloseActiveRegister,
  canCloseRegisters,
  onNavigateOpenCaja,
  onOpenCloseModal,
  onViewSummaryModal,
  feedback,
}) => {
  const [filterUser, setFilterUser] = useState<string>('(todos)');
  const [filterBoxType, setFilterBoxType] = useState<string>('(todos)');
  const [filterStatus, setFilterStatus] = useState<string>('(todos)');
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [remoteRegisters, setRemoteRegisters] = useState<
    CashRegisterRecord[] | null
  >(null);
  const [loadingPage, setLoadingPage] = useState(false);

  useEffect(() => {
    if (!token) {
      setRemoteRegisters(null);
      return;
    }

    let cancelled = false;
    setLoadingPage(true);

    const statusParam =
      filterStatus === 'Abierta'
        ? 'ABIERTA'
        : filterStatus === 'Cerrada'
          ? 'CERRADA'
          : undefined;
    const fromIso = fromDate
      ? new Date(`${fromDate}T00:00:00`).toISOString()
      : undefined;
    const toIso = toDate
      ? new Date(`${toDate}T23:59:59.999`).toISOString()
      : undefined;

    TreasuryApi.listRegisters(token, effectiveBranch, {
      status: statusParam,
      from: fromIso,
      to: toIso,
      page,
      limit: PAGE_SIZE,
    })
      .then((rows) => {
        if (!cancelled) {
          setRemoteRegisters(rows);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRemoteRegisters(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingPage(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, effectiveBranch, filterStatus, fromDate, toDate, page, registers]);

  const sourceRegisters = remoteRegisters ?? registers;

  const availableUsers = useMemo(() => {
    const set = new Set(
      sourceRegisters.map((r) => r.userFullName).filter(Boolean),
    );
    return Array.from(set);
  }, [sourceRegisters]);

  const filteredRegisters = useMemo(() => {
    return sourceRegisters.filter((r) => {
      if (effectiveBranch && r.branch !== effectiveBranch) return false;
      if (filterUser !== '(todos)' && r.userFullName !== filterUser) return false;
      if (filterBoxType !== '(todos)' && r.boxType !== filterBoxType) return false;
      if (filterStatus === 'Abierta' && r.status !== 'ABIERTA') return false;
      if (filterStatus === 'Cerrada' && r.status !== 'CERRADA') return false;
      return true;
    });
  }, [sourceRegisters, effectiveBranch, filterUser, filterBoxType, filterStatus]);

  const hasNextPage = Boolean(
    token && remoteRegisters && remoteRegisters.length >= PAGE_SIZE,
  );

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
          onChangeBranch={(branch) => {
            setPage(1);
            setSelectedBranch(branch);
          }}
          filterBoxType={filterBoxType}
          onChangeFilterBoxType={setFilterBoxType}
          filterStatus={filterStatus}
          onChangeFilterStatus={(val) => {
            setPage(1);
            setFilterStatus(val);
          }}
          fromDate={fromDate}
          onChangeFromDate={(val) => {
            setPage(1);
            setFromDate(val);
          }}
          toDate={toDate}
          onChangeToDate={(val) => {
            setPage(1);
            setToDate(val);
          }}
          onClearDates={() => {
            setPage(1);
            setFromDate('');
            setToDate('');
          }}
          canOperateCash={canOperateCash}
          canOpenNewRegister={canOpenNewRegister}
          hasOpenRegister={hasOpenRegister}
          onCloseActiveRegister={onCloseActiveRegister}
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

        {token && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#80AED8] bg-white dark:bg-slate-800 px-3 py-2 text-xs text-slate-700 dark:text-slate-200">
            <span>
              Mostrando <strong>{filteredRegisters.length}</strong> cajas — Página{' '}
              <strong>{page}</strong>
              {loadingPage ? ' (actualizando...)' : ''}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || loadingPage}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="justi-btn-primary py-1 px-2.5 text-[11px] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              <button
                type="button"
                disabled={!hasNextPage || loadingPage}
                onClick={() => setPage((p) => p + 1)}
                className="justi-btn-primary py-1 px-2.5 text-[11px] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
