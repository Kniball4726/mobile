import React from 'react';
import { Banknote, Plus, Split, Trash2 } from 'lucide-react';
import { CustomerItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';
import { PaymentMethodOption } from '../constants/pos.constants';
import {
  calculatePaymentBalance,
  SplitPaymentDraft,
} from '../utils/pos-calculations';
import { PosPaymentActionBar } from './PosPaymentActionBar';
import { PosPaymentDesktopTable } from './PosPaymentDesktopTable';
import { PosPaymentMobileForm } from './PosPaymentMobileForm';

interface PosPaymentSectionProps {
  paymentLabel: string;
  setPaymentLabel: (val: string) => void;
  selectedCardPlan: string;
  setSelectedCardPlan: (val: string) => void;
  isCardPayment: boolean;
  isCashPayment: boolean;
  cashTenderedInput: string;
  setCashTenderedInput: (val: string) => void;
  splitPayments: SplitPaymentDraft[];
  onToggleSplitMode: () => void;
  onAddSplitLine: () => void;
  onUpdateSplitLine: (
    id: string,
    patch: Partial<Pick<SplitPaymentDraft, 'paymentLabel' | 'amountPesos'>>,
  ) => void;
  onRemoveSplitLine: (id: string) => void;
  paymentMethods: PaymentMethodOption[];
  cardPlans: string[];
  totals: {
    grossPesos: number;
    discountPesos: number;
    finalTotalPesos: number;
  };
  activeDiscountPercent: number;
  selectedCustomer: CustomerItem | null;
  customerSearch: string;
  defaultCustomerLabel: string;
  generalObservations: string;
  setGeneralObservations: (val: string) => void;
  submitting: boolean;
  onCheckout: () => void;
  onCancel: () => void;
}

const CASH_QUICK_BILLS = [1000, 2000, 5000, 10000, 20000, 50000];

export const PosPaymentSection: React.FC<PosPaymentSectionProps> = ({
  paymentLabel,
  setPaymentLabel,
  selectedCardPlan,
  setSelectedCardPlan,
  isCardPayment,
  isCashPayment,
  cashTenderedInput,
  setCashTenderedInput,
  splitPayments,
  onToggleSplitMode,
  onAddSplitLine,
  onUpdateSplitLine,
  onRemoveSplitLine,
  paymentMethods,
  cardPlans,
  totals,
  activeDiscountPercent,
  selectedCustomer,
  customerSearch,
  defaultCustomerLabel,
  generalObservations,
  setGeneralObservations,
  submitting,
  onCheckout,
  onCancel,
}) => {
  const isSplitMode = splitPayments.length > 0;
  const parsedCash = parseFloat(cashTenderedInput);
  const cashTenderedPesos =
    !isNaN(parsedCash) && parsedCash > 0 ? parsedCash : null;

  const balance = calculatePaymentBalance({
    totalPesos: totals.finalTotalPesos,
    splitPayments,
    cashTenderedPesos,
    isPrimaryCash: isCashPayment,
  });

  return (
    <>
      <div className="border border-[#80AED8] dark:border-slate-700 bg-[#E8ECF8] dark:bg-slate-800/90 rounded-sm overflow-hidden transition-colors">
        <div className="justi-section-header flex items-center justify-between">
          <span>Formas de Pago</span>
          <button
            type="button"
            onClick={onToggleSplitMode}
            aria-pressed={isSplitMode}
            className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/20 hover:bg-white/30 text-white inline-flex items-center gap-1 transition motion-reduce:transition-none"
          >
            <Split className="h-3.5 w-3.5" />
            <span>
              {isSplitMode ? 'Volver a pago único' : 'Pago Combinado (Split)'}
            </span>
          </button>
        </div>

        {!isSplitMode ? (
          <>
            <PosPaymentMobileForm
              paymentLabel={paymentLabel}
              setPaymentLabel={setPaymentLabel}
              selectedCardPlan={selectedCardPlan}
              setSelectedCardPlan={setSelectedCardPlan}
              isCardPayment={isCardPayment}
              paymentMethods={paymentMethods}
              cardPlans={cardPlans}
              totals={totals}
              activeDiscountPercent={activeDiscountPercent}
            />

            <PosPaymentDesktopTable
              paymentLabel={paymentLabel}
              setPaymentLabel={setPaymentLabel}
              selectedCardPlan={selectedCardPlan}
              setSelectedCardPlan={setSelectedCardPlan}
              isCardPayment={isCardPayment}
              paymentMethods={paymentMethods}
              cardPlans={cardPlans}
              totals={totals}
              activeDiscountPercent={activeDiscountPercent}
              selectedCustomer={selectedCustomer}
              customerSearch={customerSearch}
              defaultCustomerLabel={defaultCustomerLabel}
            />

            {isCashPayment && totals.finalTotalPesos > 0 && (
              <div className="px-2.5 pb-2.5">
                <div className="rounded border border-emerald-300 dark:border-emerald-800 bg-emerald-50/90 dark:bg-emerald-950/40 p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <label
                      htmlFor="pos-cash-tendered"
                      className="font-bold text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1"
                    >
                      <Banknote className="h-4 w-4" /> Efectivo recibido:
                    </label>
                    <input
                      id="pos-cash-tendered"
                      name="cash-tendered"
                      type="number"
                      min="0"
                      step="100"
                      autoComplete="off"
                      placeholder={`${totals.finalTotalPesos.toFixed(2)}…`}
                      value={cashTenderedInput}
                      onChange={(e) => setCashTenderedInput(e.target.value)}
                      className="justi-input w-28 text-right font-mono font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                    />
                    <div className="flex flex-wrap gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setCashTenderedInput(totals.finalTotalPesos.toFixed(2))
                        }
                        className="px-1.5 py-0.5 rounded border border-emerald-400 dark:border-emerald-700 bg-white dark:bg-slate-900 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100"
                      >
                        Exacto
                      </button>
                      {CASH_QUICK_BILLS.filter(
                        (b) => b >= totals.finalTotalPesos,
                      )
                        .slice(0, 3)
                        .map((bill) => (
                          <button
                            key={bill}
                            type="button"
                            onClick={() => setCashTenderedInput(String(bill))}
                            className="px-1.5 py-0.5 rounded border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-100"
                          >
                            ${formatPesos(bill, 0)}
                          </button>
                        ))}
                    </div>
                  </div>

                  <div
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    className="flex items-center gap-3 font-mono"
                  >
                    {balance.remainingPesos > 0 ? (
                      <span className="font-extrabold text-red-600 dark:text-red-400">
                        Falta: ${formatPesos(balance.remainingPesos)}
                      </span>
                    ) : (
                      <span className="font-extrabold text-emerald-700 dark:text-emerald-300 text-sm">
                        Vuelto: ${formatPesos(balance.changeDuePesos)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="p-2.5 space-y-2 text-xs">
            {splitPayments.map((line, idx) => (
              <div
                key={line.id}
                className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-white dark:bg-slate-900 border border-[#9CC2E5] dark:border-slate-700 rounded p-2"
              >
                <span className="font-bold text-[#1B5E91] dark:text-sky-300 w-5">
                  #{idx + 1}
                </span>
                <select
                  name={`split-payment-method-${line.id}`}
                  autoComplete="off"
                  aria-label={`Medio de pago ${idx + 1}`}
                  value={line.paymentLabel}
                  onChange={(e) =>
                    onUpdateSplitLine(line.id, { paymentLabel: e.target.value })
                  }
                  className="justi-select flex-1 min-w-[160px] font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  {paymentMethods.map((m) => (
                    <option key={m.label} value={m.label}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <input
                  name={`split-payment-amount-${line.id}`}
                  type="number"
                  min="0"
                  step="0.01"
                  autoComplete="off"
                  aria-label={`Importe del medio de pago ${idx + 1}`}
                  value={line.amountPesos || ''}
                  onChange={(e) =>
                    onUpdateSplitLine(line.id, {
                      amountPesos: Math.max(0, parseFloat(e.target.value) || 0),
                    })
                  }
                  placeholder="0.00…"
                  className="justi-input w-32 text-right font-mono font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                />
                {splitPayments.length > 2 && (
                  <button
                    type="button"
                    onClick={() => onRemoveSplitLine(line.id)}
                    aria-label={`Quitar medio de pago ${idx + 1}`}
                    className="p-1.5 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={onAddSplitLine}
                className="px-2.5 py-1 rounded border border-[#1B5E91] text-[#1B5E91] dark:text-sky-300 dark:border-sky-500 font-bold text-[11px] hover:bg-sky-50 dark:hover:bg-slate-700 inline-flex items-center gap-1"
              >
                <Plus className="h-3.5 w-3.5" /> Agregar otro medio de pago
              </button>
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="flex items-center gap-3 font-mono text-xs"
              >
                <span className="text-slate-700 dark:text-slate-200">
                  Cubierto:{' '}
                  <strong>
                    ${formatPesos(balance.totalPaidPesos)}
                  </strong>{' '}
                  / ${formatPesos(totals.finalTotalPesos)}
                </span>
                {balance.remainingPesos > 0 ? (
                  <span className="font-extrabold text-red-600 dark:text-red-400">
                    Resta: ${formatPesos(balance.remainingPesos)}
                  </span>
                ) : (
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                    Vuelto: ${formatPesos(balance.changeDuePesos)}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <PosPaymentActionBar
        generalObservations={generalObservations}
        setGeneralObservations={setGeneralObservations}
        submitting={submitting}
        onCheckout={onCheckout}
        onCancel={onCancel}
      />
    </>
  );
};
