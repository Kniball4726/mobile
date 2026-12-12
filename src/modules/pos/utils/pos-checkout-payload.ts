import { CartItem, CustomerItem } from '../../../types/domain.types';
import { centsToPesos, pesosToCents } from '../../../utils/formatters';
import {
  PrintableReceiptItem,
  PrintableReceiptPayment,
} from '../../../utils/receipt-printer';
import { PaymentMethodOption } from '../constants/pos.constants';
import {
  buildPaymentReference,
  buildSaleItemsPayload,
  calculateCartLine,
  SplitPaymentDraft,
} from './pos-calculations';

interface BuildSharedSaleDataParams {
  cart: CartItem[];
  generalDiscountPercent: number;
  selectedCustomer: CustomerItem | null;
  applyCrmDiscount: boolean;
  paymentLabel: string;
  manualRef?: string;
  isCardPayment: boolean;
  selectedCardPlan: string;
  customerSearch: string;
  defaultCustomerLabel: string;
  remitoNumber: string;
}

interface BuildPaymentsPayloadParams {
  splitPayments: SplitPaymentDraft[];
  isCashPayment: boolean;
  cashTenderedPesos: number | null;
  selectedPayOption: PaymentMethodOption;
  paymentLabel: string;
  targetTotalCents: number;
  defaultReference: string;
}

export interface PosSalePayload {
  items: ReturnType<typeof buildSaleItemsPayload>;
  customerId: string | null;
  applyCustomerDiscount: boolean;
  reference: string;
}

export interface PosPaymentsPayload {
  backendPayments: Array<{
    method: 'CASH' | 'CARD' | 'TRANSFER';
    amountCents: number;
    reference: string | null;
  }>;
  printablePayments: PrintableReceiptPayment[];
}

export function buildPrintableItems(
  cart: CartItem[],
  generalDiscountPercent: number,
): PrintableReceiptItem[] {
  return cart.map((item) => {
    const calculation = calculateCartLine(item, generalDiscountPercent);
    return {
      name: item.product.name,
      sku: item.product.sku,
      quantity: item.quantity,
      unitPricePesos: calculation.priceWithDesc,
      lineTotalPesos: calculation.lineTotal,
    };
  });
}

export function buildSharedSaleData({
  cart,
  generalDiscountPercent,
  selectedCustomer,
  applyCrmDiscount,
  paymentLabel,
  manualRef,
  isCardPayment,
  selectedCardPlan,
  customerSearch,
  defaultCustomerLabel,
  remitoNumber,
}: BuildSharedSaleDataParams): PosSalePayload {
  return {
    items: buildSaleItemsPayload(cart, generalDiscountPercent),
    customerId: selectedCustomer?._id ?? null,
    applyCustomerDiscount: Boolean(
      selectedCustomer?.activeDiscount?.isAvailable && applyCrmDiscount,
    ),
    reference: buildPaymentReference({
      paymentLabel,
      manualRef,
      isCardPayment,
      selectedCardPlan,
      selectedCustomer,
      customerSearch,
      defaultCustomerLabel,
      remitoNumber,
    }),
  };
}

export function buildPaymentsPayload({
  splitPayments,
  isCashPayment,
  cashTenderedPesos,
  selectedPayOption,
  paymentLabel,
  targetTotalCents,
  defaultReference,
}: BuildPaymentsPayloadParams): PosPaymentsPayload {
  if (splitPayments.length > 0) {
    const activeLines = splitPayments.filter((line) => line.amountPesos > 0);
    return {
      backendPayments: activeLines.map((line) => ({
        method: line.backendMethod,
        amountCents: pesosToCents(line.amountPesos),
        reference: `${line.paymentLabel} (Combinado)`,
      })),
      printablePayments: activeLines.map((line) => ({
        label: line.paymentLabel,
        amountPesos: line.amountPesos,
      })),
    };
  }

  const tenderedCents =
    isCashPayment &&
    cashTenderedPesos !== null &&
    pesosToCents(cashTenderedPesos) >= targetTotalCents
      ? pesosToCents(cashTenderedPesos)
      : targetTotalCents;

  return {
    backendPayments: [
      {
        method: selectedPayOption.backendMethod,
        amountCents: tenderedCents,
        reference: defaultReference,
      },
    ],
    printablePayments: [
      {
        label: paymentLabel,
        amountPesos: centsToPesos(tenderedCents),
      },
    ],
  };
}
