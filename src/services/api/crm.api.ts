import { CustomerItem, CustomerIvaCondition } from '../../types/domain.types';
import { request } from './client';

export const CrmApi = {
  searchCustomers(
    token: string,
    query = '',
    onlyWithDiscount = false,
    branch?: string,
    limit = 100,
    page = 1,
  ): Promise<CustomerItem[]> {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (onlyWithDiscount) params.set('onlyWithDiscount', 'true');
    if (branch && (branch === 'LOCALES' || branch === 'CARRERAS')) {
      params.set('branch', branch);
    }
    if (limit !== 100) params.set('limit', String(limit));
    if (page > 1) params.set('page', String(page));
    const qs = params.toString() ? `?${params.toString()}` : '';
    return request<CustomerItem[]>(
      `/crm/customers/search${qs}`,
      { method: 'GET' },
      token,
    );
  },

  registerOrUpdateCustomer(
    token: string,
    payload: {
      fullName: string;
      email: string;
      discountPercentage: number;
      branch?: 'LOCALES' | 'CARRERAS';
      dni?: string | null;
      taxId?: string | null;
      ivaCondition?: CustomerIvaCondition;
    },
  ): Promise<CustomerItem> {
    return request<CustomerItem>(
      '/crm/customers',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  assignDiscount(
    token: string,
    customerId: string,
    discountPercentage: number,
    fiscal?: {
      dni?: string | null;
      taxId?: string | null;
      ivaCondition?: CustomerIvaCondition;
    },
  ): Promise<CustomerItem> {
    return request<CustomerItem>(
      `/crm/customers/${customerId}/discount`,
      {
        method: 'PATCH',
        body: JSON.stringify({ discountPercentage, ...(fiscal ?? {}) }),
      },
      token,
    );
  },

  updateCustomer(
    token: string,
    customerId: string,
    payload: {
      fullName?: string;
      email?: string;
      discountPercentage?: number;
      branch?: 'LOCALES' | 'CARRERAS';
      dni?: string | null;
      taxId?: string | null;
      ivaCondition?: CustomerIvaCondition;
    },
  ): Promise<CustomerItem> {
    return request<CustomerItem>(
      `/crm/customers/${customerId}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  deleteCustomer(
    token: string,
    customerId: string,
  ): Promise<{ success: boolean; message: string }> {
    return request<{ success: boolean; message: string }>(
      `/crm/customers/${customerId}`,
      {
        method: 'DELETE',
      },
      token,
    );
  },
};
