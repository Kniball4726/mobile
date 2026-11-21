import { useCallback, useEffect, useState } from 'react';
import { TreasuryApi } from '../../../services/api/treasury.api';
import {
  CashRegisterRecord,
  ClosureSummary,
} from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

interface UseRegisterClosureModalOptions {
  token?: string;
  registers: CashRegisterRecord[];
  autoOpenCloseRegisterId?: string | null;
  onClearAutoOpenClose?: () => void;
  onCloseRegister: (
    id: string,
    payload?: { declaredCash?: number; observations?: string },
  ) => Promise<void> | void;
  onFeedback: (msg: string | null) => void;
}

export function useRegisterClosureModal({
  token,
  registers,
  autoOpenCloseRegisterId,
  onClearAutoOpenClose,
  onCloseRegister,
  onFeedback,
}: UseRegisterClosureModalOptions) {
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const [selectedRegisterForSummary, setSelectedRegisterForSummary] =
    useState<CashRegisterRecord | null>(null);
  const [currentSummary, setCurrentSummary] = useState<ClosureSummary | null>(
    null,
  );
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [declaredCashInput, setDeclaredCashInput] = useState<string>('');
  const [closeObservationsInput, setCloseObservationsInput] =
    useState<string>('');
  const [isReadOnlyView, setIsReadOnlyView] = useState(false);
  const [isSubmittingClose, setIsSubmittingClose] = useState(false);

  const handleOpenCloseModal = useCallback(
    async (reg: CashRegisterRecord) => {
      setSelectedRegisterForSummary(reg);
      setIsReadOnlyView(false);
      setCloseObservationsInput(reg.observations || '');
      setSummaryError(null);
      setSummaryModalOpen(true);

      if (token) {
        setLoadingSummary(true);
        try {
          const sum = await TreasuryApi.getRegisterSummary(token, reg.id);
          setCurrentSummary(sum);
          setDeclaredCashInput(sum.expectedCash.toFixed(2));
        } catch (err: unknown) {
          console.error('Error al obtener arqueo de caja:', err);
          setSummaryError(
            getErrorMessage(
              err,
              'No se pudo obtener el arqueo preliminar de la caja.',
            ),
          );
        } finally {
          setLoadingSummary(false);
        }
      } else {
        setDeclaredCashInput(reg.currentBalance.toFixed(2));
      }
    },
    [token],
  );

  useEffect(() => {
    if (autoOpenCloseRegisterId && registers.length > 0) {
      const target = registers.find((r) => r.id === autoOpenCloseRegisterId);
      if (target && target.status === 'ABIERTA') {
        handleOpenCloseModal(target);
      }
      onClearAutoOpenClose?.();
    }
  }, [
    autoOpenCloseRegisterId,
    registers,
    handleOpenCloseModal,
    onClearAutoOpenClose,
  ]);

  const handleViewSummaryModal = useCallback(
    async (reg: CashRegisterRecord) => {
      setSelectedRegisterForSummary(reg);
      setIsReadOnlyView(true);
      setSummaryError(null);
      setSummaryModalOpen(true);

      if (reg.closureSummary) {
        setCurrentSummary(reg.closureSummary);
        setDeclaredCashInput(reg.closureSummary.declaredCash.toFixed(2));
        return;
      }

      if (token) {
        setLoadingSummary(true);
        try {
          const sum = await TreasuryApi.getRegisterSummary(token, reg.id);
          setCurrentSummary(sum);
          setDeclaredCashInput(sum.declaredCash.toFixed(2));
        } catch (err: unknown) {
          console.error('Error al consultar arqueo guardado:', err);
          setSummaryError(
            getErrorMessage(
              err,
              'No se pudo cargar el desglose de cierre guardado.',
            ),
          );
        } finally {
          setLoadingSummary(false);
        }
      }
    },
    [token],
  );

  const handleConfirmClose = useCallback(async () => {
    if (!selectedRegisterForSummary) return;
    setIsSubmittingClose(true);
    try {
      const declaredNum = Number(declaredCashInput) || 0;
      await onCloseRegister(selectedRegisterForSummary.id, {
        declaredCash: declaredNum,
        observations: closeObservationsInput.trim(),
      });
      setSummaryModalOpen(false);
      onFeedback(
        `Caja cerrada exitosamente. Se guardó el arqueo de formas de pago y las ventas del vendedor se reiniciaron a 0.`,
      );
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Error al procesar el cierre de caja.'));
    } finally {
      setIsSubmittingClose(false);
    }
  }, [
    selectedRegisterForSummary,
    declaredCashInput,
    closeObservationsInput,
    onCloseRegister,
    onFeedback,
  ]);

  return {
    handleOpenCloseModal,
    handleViewSummaryModal,
    modalProps: {
      isOpen: summaryModalOpen,
      onClose: () => setSummaryModalOpen(false),
      selectedRegister: selectedRegisterForSummary,
      isReadOnlyView,
      loadingSummary,
      summaryError,
      currentSummary,
      declaredCashInput,
      setDeclaredCashInput,
      closeObservationsInput,
      setCloseObservationsInput,
      onConfirmClose: handleConfirmClose,
      isSubmittingClose,
    },
  };
}
