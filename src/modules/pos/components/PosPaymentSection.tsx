import React from 'react';
import { CustomerItem } from '../../../types/domain.types';
import { PaymentMethodOption } from '../constants/pos.constants';
import { PosPaymentActionBar } from './PosPaymentActionBar';
import { PosPaymentDesktopTable } from './PosPaymentDesktopTable';
import { PosPaymentMobileForm } from './PosPaymentMobileForm';

interface PosPaymentSectionProps {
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
  generalObservations: string;
  setGeneralObservations: (val: string) => void;
  submitting: boolean;
  onCheckout: () => void;
  onCancel: () => void;
}

export const PosPaymentSection: React.FC<PosPaymentSectionProps> = ({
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
  generalObservations,
  setGeneralObservations,
  submitting,
  onCheckout,
  onCancel,
}) => {
  return (
    <>
      <div className="border border-[#80AED8] bg-[#E8ECF8] rounded-sm overflow-hidden">
        <div className="justi-section-header">Formas de Pago</div>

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
