import {
  BusinessIntelligenceData,
  SaleAfipInvoice,
  SalePreviewResponse,
  SaleRecord,
} from '../../types/domain.types';
import { request } from './client';

export const SalesApi = {
  previewSale(
    token: string,
    payload: {
      items: Array<{
        productId: string;
        quantity: number;
        customPriceCents?: number;
        discountPercentage?: number;
      }>;
      customerId?: string | null;
      applyCustomerDiscount: boolean;
      discountPercentage?: number;
    },
  ): Promise<SalePreviewResponse> {
    return request<SalePreviewResponse>(
      '/sales/preview',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  createSale(
    token: string,
    idempotencyKey: string,
    payload: {
      items: Array<{
        productId: string;
        quantity: number;
        customPriceCents?: number;
        discountPercentage?: number;
      }>;
      customerId?: string | null;
      applyCustomerDiscount: boolean;
      discountPercentage?: number;
      payments: Array<{
        method: 'CASH' | 'CARD' | 'TRANSFER';
        amountCents: number;
        reference?: string | null;
      }>;
      fiscal?: {
        emitAfip?: boolean;
        cbteTipoOverride?: number;
        docTipo?: number;
        docNro?: string;
        condicionIva?: string;
      };
    },
  ): Promise<{
    idempotentReplay: boolean;
    sale: {
      _id: string;
      receiptNumber: string;
      subtotalCents: number;
      discountPercentageApplied: number;
      discountCents: number;
      taxCents: number;
      totalCents: number;
      changeDueCents: number;
      afipInvoice?: SaleAfipInvoice | null;
      createdAt: string;
    };
    afipError?: string;
  }> {
    return request(
      '/sales',
      {
        method: 'POST',
        headers: {
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({
          ...payload,
          idempotencyKey,
          deviceTimestamp: new Date().toISOString(),
        }),
      },
      token,
    );
  },

  emitSaleAfipInvoice(
    token: string,
    saleId: string,
    fiscal?: {
      cbteTipoOverride?: number;
      docTipo?: number;
      docNro?: string;
      condicionIva?: string;
    },
  ): Promise<SaleAfipInvoice | null> {
    return request<SaleAfipInvoice | null>(
      `/sales/${encodeURIComponent(saleId)}/afip/emit`,
      {
        method: 'POST',
        body: JSON.stringify(fiscal || {}),
      },
      token,
    );
  },

  emitSaleAfipCreditNote(
    token: string,
    saleId: string,
  ): Promise<SaleAfipInvoice | null> {
    return request<SaleAfipInvoice | null>(
      `/sales/${encodeURIComponent(saleId)}/afip/credit-note`,
      { method: 'POST', body: JSON.stringify({}) },
      token,
    );
  },

  cancelSale(
    token: string,
    saleId: string,
    reason?: string,
  ): Promise<{
    cancelled: boolean;
    sale: SaleRecord;
    afipCreditNoteError?: string;
  }> {
    return request(
      `/sales/${encodeURIComponent(saleId)}/cancel`,
      {
        method: 'POST',
        body: JSON.stringify({ reason }),
      },
      token,
    );
  },

  listSales(
    token: string,
    cashierId?: string,
    limit = 100,
    activeRegisterOnly?: boolean,
    options?: {
      from?: string;
      to?: string;
      page?: number;
    },
  ): Promise<SaleRecord[]> {
    const params = new URLSearchParams();
    params.set('limit', String(limit));
    if (cashierId && cashierId.trim()) {
      params.set('cashierId', cashierId.trim());
    }
    if (typeof activeRegisterOnly === 'boolean') {
      params.set('activeRegisterOnly', String(activeRegisterOnly));
    }
    if (options?.from) {
      params.set('from', options.from);
    }
    if (options?.to) {
      params.set('to', options.to);
    }
    if (options?.page && options.page > 1) {
      params.set('page', String(options.page));
    }
    return request<SaleRecord[]>(
      `/sales?${params.toString()}`,
      { method: 'GET' },
      token,
    );
  },

  createMercadoPagoQr(
    token: string,
    payload: {
      totalPesos: number;
      title?: string;
      externalReference: string;
    },
  ): Promise<{
    isAvailable: boolean;
    status: 'pending' | 'approved' | 'rejected' | 'disabled';
    externalReference: string;
    initPoint?: string;
    qrData?: string;
    qrImageUrl?: string;
    message?: string;
  }> {
    return request(
      '/sales/mercadopago/create-qr-order',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  checkMercadoPagoStatus(
    token: string,
    externalReference: string,
  ): Promise<{
    isPaid: boolean;
    status: string;
    paymentId?: string;
    paymentMethodId?: string;
    amount?: number;
    message?: string;
  }> {
    return request(
      `/sales/mercadopago/order-status/${encodeURIComponent(externalReference)}`,
      { method: 'GET' },
      token,
    );
  },

  getBusinessIntelligence(
    token: string,
    timeRange: 'today' | '7d' | '30d' | 'all' = '7d',
    branch = 'ALL',
  ): Promise<BusinessIntelligenceData> {
    const params = new URLSearchParams();
    if (timeRange) params.append('timeRange', timeRange);
    if (branch) params.append('branch', branch);
    return request<BusinessIntelligenceData>(
      `/sales/analytics/business-intelligence?${params.toString()}`,
      { method: 'GET' },
      token,
    );
  },
};
