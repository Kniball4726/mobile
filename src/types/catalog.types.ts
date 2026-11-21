export interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  colorHex: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductItem {
  _id: string;
  externalId: number | null;
  categoryId: string;
  categoryName?: string;
  sku: string;
  barcode: string | null;
  name: string;
  price: number;
  priceCents: number;
  costCents?: number;
  taxRateBasisPoints: number;
  stock: number;
  minStockAlert?: number;
  trackInventory?: boolean;
  unit: 'UNIT' | 'KG' | 'LITER';
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProductInput {
  name: string;
  categoryId: string;
  sku: string;
  barcode?: string | null;
  priceCents: number;
  costCents?: number;
  initialStock?: number;
  minStockAlert?: number;
  unit?: 'UNIT' | 'KG' | 'LITER';
}

export interface UpdateProductInput {
  name?: string;
  categoryId?: string;
  sku?: string;
  barcode?: string | null;
  priceCents?: number;
  costCents?: number;
  stock?: number;
  minStockAlert?: number;
  isActive?: boolean;
}
