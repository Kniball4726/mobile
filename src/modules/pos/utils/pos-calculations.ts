import { getCbteTipoFromComprobante } from '../../../constants/fiscal.constants';
import { CartItem, CustomerItem } from '../../../types/domain.types';
import { pesosToCents } from '../../../utils/formatters';

export interface PosFiscalOptions {
  cbteTipoOverride?: number;
  docNro?: string;
  condicionIva?: string;
}

export interface PosCartLineCalc {
  unitPrice: number;
  descPercent: number;
  priceWithDesc: number;
  lineTotal: number;
  subSinImp: number;
}

export interface PosCartTotals {
  grossPesos: number;
  discountPesos: number;
  netWithoutTax: number;
  ivaAmount: number;
  finalTotalPesos: number;
}

export interface SaleItemPayload {
  productId: string;
  quantity: number;
  customPriceCents: number;
  discountPercentage?: number;
}

export interface PaymentReferenceParams {
  paymentLabel: string;
  manualRef?: string;
  isCardPayment: boolean;
  selectedCardPlan: string;
  selectedCustomer: CustomerItem | null;
  customerSearch: string;
  defaultCustomerLabel: string;
  remitoNumber: string;
}

export function parseDiscountInput(val: string): number {
  const clean = val.trim();
  if (!clean || clean === '-' || clean === '+') return 0;
  if (clean.startsWith('+')) {
    const num = parseFloat(clean.slice(1));
    return isNaN(num) ? 0 : -num; // recargo como descuento negativo
  }
  if (clean.startsWith('-')) {
    const num = parseFloat(clean.slice(1));
    return isNaN(num) ? 0 : Math.min(100, Math.max(0, num));
  }
  const num = parseFloat(clean);
  if (isNaN(num)) return 0;
  return Math.min(100, Math.max(0, num));
}

export function formatDiscountInput(discountPercent: number): string {
  if (discountPercent === 0) return '';
  return discountPercent > 0
    ? `-${discountPercent}`
    : `+${Math.abs(discountPercent)}`;
}

export function calculateCartLine(
  item: CartItem,
  generalDiscountPercent: number,
): PosCartLineCalc {
  const unitPrice =
    typeof item.customPrice === 'number'
      ? item.customPrice
      : item.product.price;
  const descPercent =
    typeof item.discountPercent === 'number'
      ? item.discountPercent
      : generalDiscountPercent;
  const priceWithDesc = Number(
    (unitPrice * (1 - descPercent / 100)).toFixed(2),
  );
  const lineTotal = Number((priceWithDesc * item.quantity).toFixed(2));
  const subSinImp = Number((lineTotal / 1.21).toFixed(2));

  return {
    unitPrice,
    descPercent,
    priceWithDesc,
    lineTotal,
    subSinImp,
  };
}

export function calculateCartTotals(
  cart: CartItem[],
  generalDiscountPercent: number,
): PosCartTotals {
  let grossPesos = 0;
  let discountPesos = 0;
  let finalTotalPesos = 0;

  cart.forEach((item) => {
    const { unitPrice, priceWithDesc, lineTotal } = calculateCartLine(
      item,
      generalDiscountPercent,
    );
    grossPesos += unitPrice * item.quantity;
    discountPesos += (unitPrice - priceWithDesc) * item.quantity;
    finalTotalPesos += lineTotal;
  });

  grossPesos = Number(grossPesos.toFixed(2));
  discountPesos = Number(discountPesos.toFixed(2));
  finalTotalPesos = Math.max(0, Number(finalTotalPesos.toFixed(2)));

  const netWithoutTax = Number((finalTotalPesos / 1.21).toFixed(2));
  const ivaAmount = Number((finalTotalPesos - netWithoutTax).toFixed(2));

  return {
    grossPesos,
    discountPesos,
    netWithoutTax,
    ivaAmount,
    finalTotalPesos,
  };
}

export function buildSaleItemsPayload(
  cart: CartItem[],
  generalDiscountPercent: number,
): SaleItemPayload[] {
  return cart.map((item) => {
    const { unitPrice, descPercent } = calculateCartLine(
      item,
      generalDiscountPercent,
    );
    return {
      productId: item.product._id,
      quantity: item.quantity,
      customPriceCents: pesosToCents(unitPrice),
      discountPercentage: descPercent > 0 ? descPercent : undefined,
    };
  });
}

export function buildPaymentReference({
  paymentLabel,
  manualRef,
  isCardPayment,
  selectedCardPlan,
  selectedCustomer,
  customerSearch,
  defaultCustomerLabel,
  remitoNumber,
}: PaymentReferenceParams): string {
  const refParts = [paymentLabel];
  if (manualRef) {
    refParts.push(manualRef);
  }
  if (isCardPayment) {
    refParts.push(`Plan: ${selectedCardPlan}`);
  }
  if (selectedCustomer) {
    refParts.push(`Cliente: ${selectedCustomer.fullName}`);
  } else {
    refParts.push(customerSearch || defaultCustomerLabel);
  }
  if (remitoNumber) {
    refParts.push(`Remito: ${remitoNumber}`);
  }
  return refParts.join(' | ');
}

export function isCardPaymentMethod(
  paymentLabel: string,
  backendMethod: 'CASH' | 'CARD' | 'TRANSFER',
): boolean {
  const upper = paymentLabel.toUpperCase();
  return (
    backendMethod === 'CARD' ||
    upper.includes('TARJETA') ||
    upper.includes('CREDITO') ||
    upper.includes('CRÉDITO') ||
    upper.includes('DEBITO') ||
    upper.includes('DÉBITO')
  );
}

export function buildFiscalOptions(
  comprobante: string,
  selectedCustomer: CustomerItem | null,
): PosFiscalOptions | undefined {
  const cbteTipoOverride = getCbteTipoFromComprobante(comprobante);
  const docNro = selectedCustomer?.taxId || selectedCustomer?.dni || undefined;
  const condicionIva = selectedCustomer?.ivaCondition || undefined;
  return cbteTipoOverride || docNro || condicionIva
    ? { cbteTipoOverride, docNro, condicionIva }
    : undefined;
}

export interface SplitPaymentDraft {
  id: string;
  paymentLabel: string;
  backendMethod: 'CASH' | 'CARD' | 'TRANSFER';
  amountPesos: number;
}

export interface PaymentBalanceSummary {
  totalPaidPesos: number;
  remainingPesos: number;
  changeDuePesos: number;
  isCovered: boolean;
}

/**
 * Calcula saldo cubierto, faltante y vuelto en pagos únicos o combinados (split payments).
 */
export function calculatePaymentBalance(params: {
  totalPesos: number;
  splitPayments: SplitPaymentDraft[];
  cashTenderedPesos?: number | null;
  isPrimaryCash?: boolean;
}): PaymentBalanceSummary {
  const total = Math.max(0, Number(params.totalPesos.toFixed(2)));
  if (params.splitPayments.length > 0) {
    const paid = Number(
      params.splitPayments
        .reduce((acc, p) => acc + Math.max(0, Number(p.amountPesos) || 0), 0)
        .toFixed(2),
    );
    const diff = Number((paid - total).toFixed(2));
    return {
      totalPaidPesos: paid,
      remainingPesos: diff < 0 ? Math.abs(diff) : 0,
      changeDuePesos: diff > 0 ? diff : 0,
      isCovered: paid + 0.005 >= total,
    };
  }

  if (
    params.isPrimaryCash &&
    typeof params.cashTenderedPesos === 'number' &&
    params.cashTenderedPesos > 0
  ) {
    const tendered = Number(params.cashTenderedPesos.toFixed(2));
    const diff = Number((tendered - total).toFixed(2));
    return {
      totalPaidPesos: tendered,
      remainingPesos: diff < 0 ? Math.abs(diff) : 0,
      changeDuePesos: diff > 0 ? diff : 0,
      isCovered: tendered + 0.005 >= total,
    };
  }

  return {
    totalPaidPesos: total,
    remainingPesos: 0,
    changeDuePesos: 0,
    isCovered: true,
  };
}

