import { BranchType, UserRole } from './auth.types';
import { ProductItem } from './catalog.types';

export interface CartItem {
  product: ProductItem;
  quantity: number;
  observations?: string;
  customPrice?: number;
  discountPercent?: number;
  discountInput?: string;
}

export interface SalePreviewResponse {
  customer: {
    id: string;
    fullName: string;
    email: string;
    discountPercentageAvailable: number;
  } | null;
  items: Array<{
    productId: string;
    sku: string;
    name: string;
    quantity: number;
    unitPriceCents: number;
    lineSubtotalCents: number;
  }>;
  subtotalCents: number;
  discountPercentageApplied: number;
  discountCents: number;
  taxCents: number;
  totalCents: number;
}

export interface SaleAfipInvoice {
  cae: string;
  caeVto: string;
  cbteTipo: number;
  puntoVenta: number;
  cbteNumero: number;
  docTipo: number;
  docNro: string;
  qrData: string | null;
  emitidoAt?: string;
}

export interface SaleRecord {
  _id: string;
  receiptNumber: string;
  cashierId: string;
  registerId?: string | null;
  cashierSnapshot?: {
    id: string;
    fullName: string;
    email: string;
    branch: BranchType;
    role: UserRole;
  } | null;
  customerId: string | null;
  customerSnapshot: {
    fullName: string;
    email: string;
    discountPercentageApplied: number;
  } | null;
  items: Array<{
    productId: string;
    sku: string;
    name: string;
    quantity: number;
    unitPriceCents: number;
    lineSubtotalCents: number;
  }>;
  subtotalCents: number;
  discountPercentageApplied: number;
  discountCents: number;
  taxCents: number;
  totalCents: number;
  payments: Array<{
    method: 'CASH' | 'CARD' | 'TRANSFER';
    amountCents: number;
    reference: string | null;
  }>;
  status: 'COMPLETED' | 'CANCELLED';
  afipInvoice?: SaleAfipInvoice | null;
  afipCreditNote?: SaleAfipInvoice | null;
  createdAt: string;
}
