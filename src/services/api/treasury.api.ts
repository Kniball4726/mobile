import {
  CashOperationRecord,
  CashRegisterRecord,
  ClosureSummary,
} from '../../types/domain.types';
import { request } from './client';

export const TreasuryApi = {
  listRegisters(
    token: string,
    branch = 'LOCALES',
    options?: {
      status?: 'ABIERTA' | 'CERRADA';
      from?: string;
      to?: string;
      page?: number;
      limit?: number;
    },
  ): Promise<CashRegisterRecord[]> {
    const params = new URLSearchParams({ branch });
    if (options?.status) params.set('status', options.status);
    if (options?.from) params.set('from', options.from);
    if (options?.to) params.set('to', options.to);
    if (options?.page && options.page > 1) params.set('page', String(options.page));
    if (options?.limit) params.set('limit', String(options.limit));
    return request<CashRegisterRecord[]>(
      `/treasury/registers?${params.toString()}`,
      { method: 'GET' },
      token,
    );
  },

  getRegisterSummary(
    token: string,
    id: string,
    declaredCash?: number,
  ): Promise<ClosureSummary> {
    const query =
      typeof declaredCash === 'number'
        ? `?declaredCash=${encodeURIComponent(declaredCash)}`
        : '';
    return request<ClosureSummary>(
      `/treasury/registers/${encodeURIComponent(id)}/summary${query}`,
      { method: 'GET' },
      token,
    );
  },

  openRegister(
    token: string,
    payload: {
      boxType: 'Ventas Sucursal' | 'Caja Consolidada';
      branch?: string;
      observations?: string;
    },
  ): Promise<CashRegisterRecord> {
    return request<CashRegisterRecord>(
      '/treasury/registers/open',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  closeRegister(
    token: string,
    id: string,
    payload?: {
      declaredCash?: number;
      observations?: string;
    },
  ): Promise<CashRegisterRecord> {
    return request<CashRegisterRecord>(
      `/treasury/registers/${encodeURIComponent(id)}/close`,
      {
        method: 'PATCH',
        body: payload ? JSON.stringify(payload) : undefined,
      },
      token,
    );
  },

  listOperations(
    token: string,
    branch = 'LOCALES',
    options?: { from?: string; to?: string; page?: number; limit?: number },
  ): Promise<CashOperationRecord[]> {
    const params = new URLSearchParams({ branch });
    if (options?.from) params.set('from', options.from);
    if (options?.to) params.set('to', options.to);
    if (options?.page && options.page > 1) params.set('page', String(options.page));
    if (options?.limit) params.set('limit', String(options.limit));
    return request<CashOperationRecord[]>(
      `/treasury/operations?${params.toString()}`,
      { method: 'GET' },
      token,
    );
  },

  createOperation(
    token: string,
    payload: {
      type:
        | 'INGRESO_EXTRAORDINARIO'
        | 'EGRESO_EXTRAORDINARIO'
        | 'TRANSFERENCIA_CAJAS'
        | 'GASTO';
      amount: number;
      category?: string;
      detail: string;
      branch?: string;
    },
  ): Promise<CashOperationRecord> {
    return request<CashOperationRecord>(
      '/treasury/operations',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },
};
