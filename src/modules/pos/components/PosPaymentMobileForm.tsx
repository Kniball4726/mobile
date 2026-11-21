import React from 'react';
import { QrCode } from 'lucide-react';
import {
  MP_QR_PAYMENT_LABEL,
  PaymentMethodOption,
} from '../constants/pos.constants';

interface PosPaymentMobileFormProps {
  paymentLabel: string;
  setPaymentLabel: (val: string) => void;
  selectedCardPlan: string;
  setSelectedCardPlan: (val: string) => void;
  isCardPayment: boolean;
  paymentMethods: PaymentMethodOption[];
  cardPlans: string[];
  totals: {
    grossPesos: number;
    finalTotalPesos: number;
  };
  activeDiscountPercent: number;
}

export const PosPaymentMobileForm: React.FC<PosPaymentMobileFormProps> = ({
  paymentLabel,
  setPaymentLabel,
  selectedCardPlan,
  setSelectedCardPlan,
  isCardPayment,
  paymentMethods,
  cardPlans,
  totals,
  activeDiscountPercent,
}) => {
  return (
    <div className="md:hidden p-2.5 space-y-2.5 text-xs">
      <div>
        <label className="block font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
          Forma de Pago (#1):
        </label>
        <select
          value={paymentLabel}
          onChange={(e) => setPaymentLabel(e.target.value)}
          className="justi-select w-full font-bold"
        >
          {paymentMethods.map((m) => (
            <option key={m.label} value={m.label}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {paymentLabel === MP_QR_PAYMENT_LABEL && (
        <div className="rounded border border-[#009EE3] bg-[#EBF7FD] dark:bg-sky-950/40 p-2 text-xs flex items-center justify-between gap-2">
          <span className="text-[#009EE3] font-bold text-[11px] flex items-center gap-1.5">
            <QrCode className="h-4 w-4" /> Cobro QR Dinámico Mercado Pago
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-300">
            Se abrirá el QR interactivo al cobrar
          </span>
        </div>
      )}

      {isCardPayment && (
        <div className="rounded border border-[#9CC2E5] dark:border-slate-700 bg-[#F4F9FE] dark:bg-slate-800/90 p-2 space-y-1">
          <label className="block text-[11px] font-bold text-[#1B5E91] dark:text-sky-300">
            Plan:
          </label>
          <select
            value={selectedCardPlan}
            onChange={(e) => setSelectedCardPlan(e.target.value)}
            className="justi-select w-full text-xs font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
          >
            {cardPlans.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-0.5">
            Sin Desc/Rec
          </label>
          <input
            type="text"
            readOnly
            value={`$${totals.grossPesos.toFixed(2)}`}
            className="justi-input w-full text-right font-mono text-xs bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
          />
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-0.5">
            % Desc CRM
          </label>
          <input
            type="text"
            readOnly
            value={`${activeDiscountPercent.toFixed(1)}%`}
            className="justi-input w-full text-right font-mono text-xs font-bold text-emerald-800 dark:text-emerald-400 bg-white dark:bg-slate-900 dark:border-slate-700"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-[#1B5E91] dark:text-sky-300 mb-0.5">
            A Cobrar
          </label>
          <input
            type="text"
            readOnly
            value={`$${totals.finalTotalPesos.toFixed(2)}`}
            className="justi-input w-full text-right font-mono text-xs font-extrabold text-[#1B5E91] dark:text-sky-300 bg-white dark:bg-slate-900 dark:border-slate-700"
          />
        </div>
      </div>
    </div>
  );
};
