import React from 'react';
import { QrCode } from 'lucide-react';
import { CustomerItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';
import {
  MP_QR_PAYMENT_LABEL,
  PaymentMethodOption,
} from '../constants/pos.constants';

interface PosPaymentDesktopTableProps {
  paymentLabel: string;
  setPaymentLabel: (val: string) => void;
  selectedCardPlan: string;
  setSelectedCardPlan: (val: string) => void;
  isCardPayment: boolean;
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
}

export const PosPaymentDesktopTable: React.FC<PosPaymentDesktopTableProps> = ({
  paymentLabel,
  setPaymentLabel,
  selectedCardPlan,
  setSelectedCardPlan,
  isCardPayment,
  paymentMethods,
  cardPlans,
  totals,
  activeDiscountPercent,
  selectedCustomer,
  customerSearch,
  defaultCustomerLabel,
}) => {
  return (
    <div className="hidden md:block p-2.5 overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="text-[#1B5E91] dark:text-sky-300 border-b border-[#9CC2E5] dark:border-slate-700">
            <th className="py-1 px-2 text-left w-8">#</th>
            <th className="py-1 px-2 text-left">Forma de Pago</th>
            <th className="py-1 px-2 text-right">Importe sin Desc/Rec</th>
            <th className="py-1 px-2 text-left">Detalles</th>
            <th className="py-1 px-2 text-right">% Desc/Rec</th>
            <th className="py-1 px-2 text-right">Importe con Desc/Rec</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-[#E5E5F7] dark:bg-slate-800/90 border-b border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100">
            <td className="p-1.5 font-bold">1</td>
            <td className="p-1.5">
              <select
                name="desktop-payment-method"
                autoComplete="off"
                aria-label="Forma de pago"
                value={paymentLabel}
                onChange={(e) => setPaymentLabel(e.target.value)}
                className="justi-select w-64 font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
              >
                {paymentMethods.map((m) => (
                  <option key={m.label} value={m.label}>
                    {m.label}
                  </option>
                ))}
              </select>
            </td>
            <td className="p-1.5 text-right font-mono">
              <input
                name="desktop-gross-total"
                type="text"
                readOnly
                aria-label="Importe sin descuentos ni recargos"
                value={formatPesos(totals.grossPesos)}
                className="justi-input w-28 text-right font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
              />
            </td>
            <td className="p-1.5 text-xs">
              {isCardPayment ? (
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap text-xs">
                    Plan:
                  </span>
                  <select
                    name="desktop-card-plan"
                    autoComplete="off"
                    aria-label="Plan de tarjeta"
                    value={selectedCardPlan}
                    onChange={(e) => setSelectedCardPlan(e.target.value)}
                    className="justi-select text-xs font-semibold w-full max-w-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
                  >
                    {cardPlans.map((plan) => (
                      <option key={plan} value={plan}>
                        {plan}
                      </option>
                    ))}
                  </select>
                </div>
              ) : paymentLabel === MP_QR_PAYMENT_LABEL ? (
                <span className="text-[#009EE3] font-bold text-xs flex items-center gap-1">
                  <QrCode className="h-3.5 w-3.5" /> Cobro QR Dinámico Mercado Pago
                </span>
              ) : (
                <span className="text-slate-600 dark:text-slate-400 text-[11px]">
                  {selectedCustomer
                    ? `Cliente: ${selectedCustomer.fullName}`
                    : customerSearch || defaultCustomerLabel}
                </span>
              )}
            </td>
            <td className="p-1.5 text-right font-mono">
              <input
                name="desktop-active-discount"
                type="text"
                readOnly
                value={activeDiscountPercent.toFixed(2)}
                aria-label="Porcentaje de descuento o recargo"
                className="justi-input w-16 text-right bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
              />
            </td>
            <td className="p-1.5 text-right font-mono">
              <input
                name="desktop-final-total"
                type="text"
                readOnly
                aria-label="Importe total con descuentos o recargos"
                value={formatPesos(totals.finalTotalPesos)}
                className="justi-input w-28 text-right font-extrabold text-[#1B5E91] dark:text-sky-300 bg-white dark:bg-slate-900 dark:border-slate-700"
              />
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr className="bg-[#DCEAF7] dark:bg-slate-900 font-bold text-[#1B5E91] dark:text-sky-300">
            <td colSpan={2} className="p-2">
              TOTALES
            </td>
            <td className="p-2 text-right">${formatPesos(totals.grossPesos)}</td>
            <td colSpan={2} className="p-2 text-right">
              Descuentos/Recargos aplicados: ${formatPesos(totals.discountPesos)}
            </td>
            <td className="p-2 text-right">${formatPesos(totals.finalTotalPesos)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};
