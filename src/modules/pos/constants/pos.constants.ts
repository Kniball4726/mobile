export interface PaymentMethodOption {
  label: string;
  backendMethod: 'CASH' | 'CARD' | 'TRANSFER';
}

export const MP_QR_PAYMENT_LABEL = 'QR mercado pago';

export const JUSTI_PAYMENT_METHODS: PaymentMethodOption[] = [
  { label: 'Efectivo', backendMethod: 'CASH' },
  { label: 'TARJETA DE CREDITO/DEB', backendMethod: 'CARD' },
  { label: 'Tarjeta debito/credito', backendMethod: 'CARD' },
  { label: 'TARJETA DE CRÉDITO/DÉBITO', backendMethod: 'CARD' },
  { label: MP_QR_PAYMENT_LABEL, backendMethod: 'TRANSFER' },
  { label: 'QR sport club', backendMethod: 'TRANSFER' },
  { label: 'diferencia vuelto / canjes', backendMethod: 'CASH' },
];

export const JUSTI_CARD_PLANS: string[] = [
  'CUOTA SIMPLE - 3 SIN INTERES (0.00 %)',
  'CREDITO AMEX - Amex - 1 Cuota sin interes (0.00 %)',
  'CREDITO AMEX - Amex - 3 cuotas s/interes (0.00 %)',
  'VISA - MASTER - CREDITO - bancarizada - 1 cuota sin interes (0.00 %)',
  'CREDITO CABAL - Cabal - 1 cuota sin interes (0.00 %)',
  'CREDITO CABAL - Cabal - 3 cuotas s/interes (0.00 %)',
  'VISA - MASTER - DEBITO - DEBITO (0.00 %)',
  'NARANJA - Naranja visa o master - 1 cuota sin interes (0.00 %)',
];

export const DISCOUNT_PRESETS_ITEM: readonly number[] = [0, 5, 10, 15];

export const DISCOUNT_PRESETS_GENERAL: ReadonlyArray<{
  label: string;
  val: number;
}> = [
  { label: 'Sin desc.', val: 0 },
  { label: '-5%', val: 5 },
  { label: '-10%', val: 10 },
  { label: '-15%', val: 15 },
  { label: '-20%', val: 20 },
];
