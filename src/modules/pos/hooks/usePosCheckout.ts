import { useCallback, useEffect, useState } from 'react';
import { SalesApi } from '../../../services/api.service';
import {
  generateOfflineFolio,
  isNetworkError,
  OfflineSyncService,
} from '../../../services/offline/offline-sync.service';
import { CartItem, CustomerItem, SaleAfipInvoice } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';
import { centsToPesos, pesosToCents } from '../../../utils/formatters';
import {
  PrintableReceiptItem,
  PrintableReceiptPayment,
} from '../../../utils/receipt-printer';
import {
  MP_QR_PAYMENT_LABEL,
  PaymentMethodOption,
} from '../constants/pos.constants';
import {
  buildFiscalOptions,
  buildPaymentReference,
  buildSaleItemsPayload,
  calculateCartLine,
  calculatePaymentBalance,
  PosCartTotals,
  PosFiscalOptions,
  SplitPaymentDraft,
} from '../utils/pos-calculations';

export interface PosLastReceipt {
  saleId?: string;
  receiptNumber: string;
  totalPesos: number;
  changeDuePesos?: number;
  discountApplied: number;
  cardPlan?: string;
  isOffline?: boolean;
  afipInvoice?: SaleAfipInvoice | null;
  afipError?: string | null;
  fiscalOptions?: PosFiscalOptions;
  customerLabel?: string;
  branch?: string;
  items?: PrintableReceiptItem[];
  payments?: PrintableReceiptPayment[];
  createdAtFormatted?: string;
}

interface UsePosCheckoutParams {
  token: string;
  isOnline: boolean;
  isCajaOpen: boolean;
  cartState: {
    cart: CartItem[];
    totals: PosCartTotals;
    generalDiscountPercent: number;
  };
  customerState: {
    selectedCustomer: CustomerItem | null;
    customerSearch: string;
    defaultCustomerLabel: string;
    applyCrmDiscount: boolean;
  };
  sucursal: 'LOCALES' | 'CARRERAS';
  comprobante: string;
  remitoNumber: string;
  paymentLabel: string;
  selectedCardPlan: string;
  isCardPayment: boolean;
  isCashPayment: boolean;
  cashTenderedPesos: number | null;
  splitPayments: SplitPaymentDraft[];
  selectedPayOption: PaymentMethodOption;
  onError: (msg: string | null) => void;
  onResetAfterSale: () => void;
  onSaleCompleted: (amountPesos: number) => void;
}

export function usePosCheckout(p: UsePosCheckoutParams) {
  const { cart, totals, generalDiscountPercent } = p.cartState;
  const { selectedCustomer, customerSearch, defaultCustomerLabel, applyCrmDiscount } =
    p.customerState;

  const [submitting, setSubmitting] = useState(false);
  const [retryingAfip, setRetryingAfip] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<PosLastReceipt | null>(null);
  const [isMpModalOpen, setIsMpModalOpen] = useState(false);

  useEffect(() => {
    if (cart.length > 0) setLastReceipt(null);
  }, [cart.length]);

  const buildPrintableItems = (): PrintableReceiptItem[] =>
    cart.map((item) => {
      const calc = calculateCartLine(item, generalDiscountPercent);
      return {
        name: item.product.name,
        sku: item.product.sku,
        quantity: item.quantity,
        unitPricePesos: calc.priceWithDesc,
        lineTotalPesos: calc.lineTotal,
      };
    });

  const buildSharedSaleData = (manualRef?: string) => ({
    items: buildSaleItemsPayload(cart, generalDiscountPercent),
    customerId: selectedCustomer ? selectedCustomer._id : null,
    applyCustomerDiscount: Boolean(
      selectedCustomer?.activeDiscount?.isAvailable && applyCrmDiscount,
    ),
    reference: buildPaymentReference({
      paymentLabel: p.paymentLabel,
      manualRef,
      isCardPayment: p.isCardPayment,
      selectedCardPlan: p.selectedCardPlan,
      selectedCustomer,
      customerSearch,
      defaultCustomerLabel,
      remitoNumber: p.remitoNumber,
    }),
  });

  const buildPaymentsPayload = (
    targetTotalCents: number,
    defaultReference: string,
  ): {
    backendPayments: Array<{
      method: 'CASH' | 'CARD' | 'TRANSFER';
      amountCents: number;
      reference: string | null;
    }>;
    printablePayments: PrintableReceiptPayment[];
  } => {
    if (p.splitPayments.length > 0) {
      const activeLines = p.splitPayments.filter((l) => l.amountPesos > 0);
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
      p.isCashPayment &&
      p.cashTenderedPesos !== null &&
      pesosToCents(p.cashTenderedPesos) >= targetTotalCents
        ? pesosToCents(p.cashTenderedPesos)
        : targetTotalCents;

    return {
      backendPayments: [
        {
          method: p.selectedPayOption.backendMethod,
          amountCents: tenderedCents,
          reference: defaultReference,
        },
      ],
      printablePayments: [
        {
          label: p.paymentLabel,
          amountPesos: centsToPesos(tenderedCents),
        },
      ],
    };
  };

  const completeSale = (receipt: PosLastReceipt, finalPesos: number) => {
    setLastReceipt(receipt);
    p.onResetAfterSale();
    p.onSaleCompleted(finalPesos);
  };

  const executeOfflineCheckout = (idempotencyKey: string, manualRef?: string) => {
    const finalPesos = totals.finalTotalPesos;
    const finalCents = pesosToCents(finalPesos);
    const discountApplied =
      totals.discountPesos > 0
        ? Math.round((totals.discountPesos / (totals.grossPesos || 1)) * 100)
        : 0;
    const offlineFolio = generateOfflineFolio(p.sucursal);
    const shared = buildSharedSaleData(manualRef);
    const fiscalOptions = buildFiscalOptions(p.comprobante, selectedCustomer);
    const { backendPayments, printablePayments } = buildPaymentsPayload(
      finalCents,
      shared.reference,
    );
    const balance = calculatePaymentBalance({
      totalPesos: finalPesos,
      splitPayments: p.splitPayments,
      cashTenderedPesos: p.cashTenderedPesos,
      isPrimaryCash: p.isCashPayment,
    });
    const cardPlan = p.isCardPayment ? p.selectedCardPlan : undefined;
    const customerLabel = selectedCustomer
      ? selectedCustomer.fullName
      : customerSearch || defaultCustomerLabel;
    const printableItems = buildPrintableItems();

    OfflineSyncService.enqueueSale({
      idempotencyKey,
      receiptNumber: offlineFolio,
      payload: {
        items: shared.items,
        customerId: shared.customerId,
        applyCustomerDiscount: shared.applyCustomerDiscount,
        payments: backendPayments,
        fiscal: fiscalOptions,
      },
      summary: {
        receiptNumber: offlineFolio,
        totalPesos: finalPesos,
        discountApplied,
        cardPlan,
        itemsCount: cart.reduce((acc, i) => acc + i.quantity, 0),
        customerLabel,
        paymentLabel:
          p.splitPayments.length > 0 ? 'Pago Combinado' : p.paymentLabel,
        branch: p.sucursal,
      },
    });

    completeSale(
      {
        receiptNumber: offlineFolio,
        totalPesos: finalPesos,
        changeDuePesos: balance.changeDuePesos,
        discountApplied,
        cardPlan,
        isOffline: true,
        fiscalOptions,
        customerLabel,
        branch: p.sucursal,
        items: printableItems,
        payments: printablePayments,
        createdAtFormatted: new Date().toLocaleString('es-AR'),
      },
      finalPesos,
    );
  };

  const handleCheckout = async (manualRef?: string) => {
    const safeRef = typeof manualRef === 'string' ? manualRef : undefined;
    p.onError(null);
    setLastReceipt(null);

    if (!p.isCajaOpen) {
      p.onError('Debe tener una caja de tipo "Ventas Sucursal" abierta antes de realizar una venta.');
      return;
    }
    if (cart.length === 0) {
      p.onError('Agregue al menos un artículo vendido antes de guardar.');
      return;
    }

    const balance = calculatePaymentBalance({
      totalPesos: totals.finalTotalPesos,
      splitPayments: p.splitPayments,
      cashTenderedPesos: p.cashTenderedPesos,
      isPrimaryCash: p.isCashPayment,
    });
    if (!balance.isCovered) {
      p.onError(
        `El importe cubierto ($${balance.totalPaidPesos.toFixed(2)}) es menor al total a cobrar ($${totals.finalTotalPesos.toFixed(2)}).`,
      );
      return;
    }

    if (
      p.splitPayments.length === 0 &&
      p.paymentLabel === MP_QR_PAYMENT_LABEL &&
      !safeRef
    ) {
      setIsMpModalOpen(true);
      return;
    }

    setSubmitting(true);
    const idempotencyKey = `justi-pos-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    if (!p.isOnline) {
      executeOfflineCheckout(idempotencyKey, safeRef);
      setSubmitting(false);
      return;
    }

    const printableItems = buildPrintableItems();
    const customerLabel = selectedCustomer
      ? selectedCustomer.fullName
      : customerSearch || defaultCustomerLabel;

    try {
      const shared = buildSharedSaleData(safeRef);
      const preview = await SalesApi.previewSale(p.token, {
        items: shared.items,
        customerId: shared.customerId,
        applyCustomerDiscount: shared.applyCustomerDiscount,
      });

      const fiscalOptions = buildFiscalOptions(p.comprobante, selectedCustomer);
      const { backendPayments, printablePayments } = buildPaymentsPayload(
        preview.totalCents,
        shared.reference,
      );

      const response = await SalesApi.createSale(p.token, idempotencyKey, {
        items: shared.items,
        customerId: shared.customerId,
        applyCustomerDiscount: shared.applyCustomerDiscount,
        payments: backendPayments,
        fiscal: fiscalOptions,
      });

      const finalPesos = centsToPesos(response.sale.totalCents);
      const changeDuePesos = centsToPesos(response.sale.changeDueCents || 0);
      completeSale(
        {
          saleId: response.sale._id,
          receiptNumber: response.sale.receiptNumber,
          totalPesos: finalPesos,
          changeDuePesos,
          discountApplied: response.sale.discountPercentageApplied,
          cardPlan: p.isCardPayment ? p.selectedCardPlan : undefined,
          isOffline: false,
          afipInvoice: response.sale.afipInvoice ?? null,
          afipError: response.afipError ?? null,
          fiscalOptions,
          customerLabel,
          branch: p.sucursal,
          items: printableItems,
          payments: printablePayments,
          createdAtFormatted: new Date(
            response.sale.createdAt || Date.now(),
          ).toLocaleString('es-AR'),
        },
        finalPesos,
      );
    } catch (err: unknown) {
      if (isNetworkError(err)) {
        executeOfflineCheckout(idempotencyKey, safeRef);
      } else {
        p.onError(getErrorMessage(err, 'Error al procesar la venta en el servidor.'));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetryAfip = useCallback(async () => {
    if (!lastReceipt?.saleId) return;
    setRetryingAfip(true);
    try {
      const invoice = await SalesApi.emitSaleAfipInvoice(
        p.token,
        lastReceipt.saleId,
        lastReceipt.fiscalOptions,
      );
      setLastReceipt((prev) =>
        prev ? { ...prev, afipInvoice: invoice, afipError: null } : prev,
      );
    } catch (err: unknown) {
      setLastReceipt((prev) =>
        prev
          ? { ...prev, afipError: getErrorMessage(err, 'No se pudo emitir la factura en AFIP.') }
          : prev,
      );
    } finally {
      setRetryingAfip(false);
    }
  }, [lastReceipt, p.token]);

  return {
    submitting,
    retryingAfip,
    lastReceipt,
    isMpModalOpen,
    setIsMpModalOpen,
    handleCheckout,
    handleRetryAfip,
  };
}
