import { ProductItem } from '../../types/domain.types';
import { request } from './client';

export type InventoryMovementType =
  | 'INITIAL'
  | 'SALE'
  | 'ADJUSTMENT'
  | 'RETURN'
  | 'RESTOCK';

export interface InventoryMovementRecord {
  _id: string;
  productId: string;
  userId: string;
  type: InventoryMovementType;
  quantityDelta: number;
  previousStock: number;
  newStock: number;
  referenceId?: string | null;
  notes?: string | null;
  createdAt: string;
}

export const InventoryApi = {
  adjustStock(
    token: string,
    payload: {
      productId: string;
      type: 'RESTOCK' | 'ADJUSTMENT' | 'RETURN';
      quantityDelta: number;
      notes?: string;
    },
  ): Promise<{ product: ProductItem; movement: InventoryMovementRecord }> {
    return request(
      '/inventory/adjust',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  getProductMovements(
    token: string,
    productId: string,
    options?: {
      type?: InventoryMovementType | '';
      from?: string;
      to?: string;
      page?: number;
      limit?: number;
    },
  ): Promise<InventoryMovementRecord[]> {
    const params = new URLSearchParams();
    if (options?.type) params.set('type', options.type);
    if (options?.from) params.set('from', options.from);
    if (options?.to) params.set('to', options.to);
    if (options?.page && options.page > 1) params.set('page', String(options.page));
    if (options?.limit) params.set('limit', String(options.limit));
    const qs = params.toString() ? `?${params.toString()}` : '';
    return request<InventoryMovementRecord[]>(
      `/inventory/products/${encodeURIComponent(productId)}/movements${qs}`,
      { method: 'GET' },
      token,
    );
  },
};
