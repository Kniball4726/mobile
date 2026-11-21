import React from 'react';
import { CashRegisterRecord, ClosureSummary } from '../../../types/domain.types';
import { ArqueoCashReconciliation } from './ArqueoCashReconciliation';
import { ArqueoDeclarationSection } from './ArqueoDeclarationSection';
import { ArqueoPaymentBreakdown } from './ArqueoPaymentBreakdown';

interface ArqueoCierreModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRegister: CashRegisterRecord | null;
  isReadOnlyView: boolean;
  loadingSummary: boolean;
  summaryError: string | null;
  currentSummary: ClosureSummary | null;
  declaredCashInput: string;
  setDeclaredCashInput: (val: string) => void;
  closeObservationsInput: string;
  setCloseObservationsInput: (val: string) => void;
  onConfirmClose: () => void;
  isSubmittingClose: boolean;
}

export const ArqueoCierreModal: React.FC<ArqueoCierreModalProps> = ({
  isOpen,
  onClose,
  selectedRegister,
  isReadOnlyView,
  loadingSummary,
  summaryError,
  currentSummary,
  declaredCashInput,
  setDeclaredCashInput,
  closeObservationsInput,
  setCloseObservationsInput,
  onConfirmClose,
  isSubmittingClose,
}) => {
  if (!isOpen) return null;

  const registerInfo = [
    { label: 'Operador', value: selectedRegister?.userFullName, cls: 'font-bold text-[#1B5E91] dark:text-sky-300' },
    { label: 'Tipo de Caja', value: selectedRegister?.boxType, cls: 'font-bold text-slate-800 dark:text-slate-100' },
    { label: 'Sucursal', value: selectedRegister?.branch, cls: 'font-bold text-slate-800 dark:text-slate-100' },
    { label: 'Apertura', value: selectedRegister?.openedAt, cls: 'font-semibold text-slate-700 dark:text-slate-300' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-3 sm:p-4 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl border border-slate-300 dark:border-slate-700 max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto transition-colors">
        <div className="bg-[#1B5E91] dark:bg-slate-800 text-white px-4 py-3 flex items-center justify-between border-b border-transparent dark:border-slate-700">
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold">
              {isReadOnlyView ? 'Resumen de Cierre de Caja (Arqueo)' : 'Arqueo y Cierre de Caja'}
            </span>
            <span
              className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                selectedRegister?.status === 'ABIERTA'
                  ? 'bg-emerald-400 dark:bg-emerald-500/20 text-slate-900 dark:text-emerald-300 dark:border dark:border-emerald-500/40'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
              }`}
            >
              {selectedRegister?.status}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white hover:text-slate-200 dark:text-slate-300 dark:hover:text-white text-lg font-bold px-2 py-0.5 rounded transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="bg-[#DCEAF7] dark:bg-slate-800/90 border-b border-[#9CC2E5] dark:border-slate-700 px-4 py-2.5 text-xs text-slate-800 dark:text-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {registerInfo.map((item) => (
            <div key={item.label}>
              <span className="block text-slate-500 dark:text-slate-400 text-[10px]">{item.label}</span>
              <span className={item.cls}>{item.value}</span>
            </div>
          ))}
        </div>

        <div className="p-4 overflow-y-auto space-y-4 text-xs text-slate-800 dark:text-slate-200 flex-1 bg-white dark:bg-slate-900">
          {loadingSummary && (
            <div className="py-12 text-center text-slate-500 dark:text-slate-400">
              <div className="animate-spin inline-block w-6 h-6 border-2 border-[#1B5E91] dark:border-sky-400 border-t-transparent rounded-full mb-2"></div>
              <p className="font-semibold">Calculando arqueo y totales por forma de pago...</p>
            </div>
          )}

          {summaryError && (
            <div className="p-3 bg-red-100 dark:bg-red-950/50 text-red-800 dark:text-red-200 rounded border border-red-300 dark:border-red-800">
              {summaryError}
            </div>
          )}

          {!loadingSummary && currentSummary && (
            <>
              <ArqueoPaymentBreakdown summary={currentSummary} />
              <ArqueoCashReconciliation summary={currentSummary} />
              <ArqueoDeclarationSection
                isReadOnlyView={isReadOnlyView}
                summary={currentSummary}
                savedObservations={selectedRegister?.observations}
                declaredCashInput={declaredCashInput}
                setDeclaredCashInput={setDeclaredCashInput}
                closeObservationsInput={closeObservationsInput}
                setCloseObservationsInput={setCloseObservationsInput}
              />
            </>
          )}
        </div>

        <div className="bg-[#DCEAF7] dark:bg-slate-800 border-t border-[#9CC2E5] dark:border-slate-700 px-4 py-3 flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="justi-btn-primary py-1.5 px-4">
            {isReadOnlyView ? 'Cerrar Ventana' : 'Cancelar'}
          </button>
          {!isReadOnlyView && (
            <button
              type="button"
              disabled={isSubmittingClose || loadingSummary}
              onClick={onConfirmClose}
              className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold py-1.5 px-5 rounded text-xs shadow disabled:opacity-50 transition-colors"
            >
              {isSubmittingClose ? 'Procesando Cierre...' : 'Confirmar Cierre de Caja'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
