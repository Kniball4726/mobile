import { useState } from 'react';
import { JUSTI_CARD_PLANS, JUSTI_PAYMENT_METHODS } from '../constants/pos.constants';
import {
  isCardPaymentMethod,
  SplitPaymentDraft,
} from '../utils/pos-calculations';

interface UsePosPaymentStateParams {
  totalPesos: number;
}

export function usePosPaymentState({ totalPesos }: UsePosPaymentStateParams) {
  const [paymentLabel, setPaymentLabel] = useState('Efectivo');
  const [selectedCardPlan, setSelectedCardPlan] = useState(
    JUSTI_CARD_PLANS[0],
  );
  const [cashTenderedInput, setCashTenderedInput] = useState('');
  const [splitPayments, setSplitPayments] = useState<SplitPaymentDraft[]>([]);
  const [generalObservations, setGeneralObservations] = useState('');

  const selectedPayOption =
    JUSTI_PAYMENT_METHODS.find((method) => method.label === paymentLabel) ??
    JUSTI_PAYMENT_METHODS[0];
  const isCardPayment = isCardPaymentMethod(
    paymentLabel,
    selectedPayOption.backendMethod,
  );
  const isCashPayment = selectedPayOption.backendMethod === 'CASH';
  const parsedCash = parseFloat(cashTenderedInput);
  const cashTenderedPesos =
    !isNaN(parsedCash) && parsedCash > 0 ? parsedCash : null;

  const toggleSplitMode = () => {
    if (splitPayments.length > 0) {
      setSplitPayments([]);
      return;
    }

    const half = Number((totalPesos / 2).toFixed(2));
    const rest = Number(Math.max(0, totalPesos - half).toFixed(2));
    setSplitPayments([
      {
        id: `sp-${Date.now()}-1`,
        paymentLabel: 'Efectivo',
        backendMethod: 'CASH',
        amountPesos: half,
      },
      {
        id: `sp-${Date.now()}-2`,
        paymentLabel: JUSTI_PAYMENT_METHODS[4]?.label || 'QR mercado pago',
        backendMethod: 'TRANSFER',
        amountPesos: rest,
      },
    ]);
  };

  const addSplitLine = () => {
    const covered = splitPayments.reduce(
      (sum, line) => sum + (line.amountPesos || 0),
      0,
    );
    const remaining = Number(Math.max(0, totalPesos - covered).toFixed(2));
    setSplitPayments((previous) => [
      ...previous,
      {
        id: `sp-${Date.now()}-${previous.length + 1}`,
        paymentLabel: 'Tarjeta debito/credito',
        backendMethod: 'CARD',
        amountPesos: remaining,
      },
    ]);
  };

  const updateSplitLine = (
    id: string,
    patch: Partial<Pick<SplitPaymentDraft, 'paymentLabel' | 'amountPesos'>>,
  ) => {
    setSplitPayments((previous) =>
      previous.map((line) => {
        if (line.id !== id) return line;
        const nextLabel = patch.paymentLabel ?? line.paymentLabel;
        const option = JUSTI_PAYMENT_METHODS.find(
          (method) => method.label === nextLabel,
        );
        return {
          ...line,
          ...patch,
          backendMethod: option?.backendMethod ?? line.backendMethod,
        };
      }),
    );
  };

  const removeSplitLine = (id: string) => {
    setSplitPayments((previous) =>
      previous.filter((line) => line.id !== id),
    );
  };

  const resetPaymentState = () => {
    setCashTenderedInput('');
    setSplitPayments([]);
    setGeneralObservations('');
  };

  return {
    paymentLabel,
    setPaymentLabel,
    selectedCardPlan,
    setSelectedCardPlan,
    cashTenderedInput,
    setCashTenderedInput,
    splitPayments,
    generalObservations,
    setGeneralObservations,
    selectedPayOption,
    isCardPayment,
    isCashPayment,
    cashTenderedPesos,
    toggleSplitMode,
    addSplitLine,
    updateSplitLine,
    removeSplitLine,
    resetPaymentState,
  };
}
