import { ProductItem } from '../../../types/domain.types';
import { centsToPesos, pesosToCents } from '../../../utils/formatters';

export function getProductDisplayPrice(product: ProductItem): number {
  return product.priceCents > 0
    ? centsToPesos(product.priceCents)
    : product.price || 0;
}

export function getProductDisplayCost(product: ProductItem): number {
  return (product.costCents || 0) > 0 ? centsToPesos(product.costCents || 0) : 0;
}

export function getProductPriceInputValue(product: ProductItem): string {
  return product.priceCents > 0
    ? centsToPesos(product.priceCents).toFixed(2)
    : String(product.price || 0);
}

export function getProductCostInputValue(product: ProductItem): string {
  return (product.costCents || 0) > 0
    ? centsToPesos(product.costCents || 0).toFixed(2)
    : '0.00';
}

export function parsePriceToCents(raw: string): number | null {
  const parsed = parseFloat(raw);
  if (Number.isNaN(parsed) || parsed < 0) return null;
  return pesosToCents(parsed);
}

export function parseOptionalCostToCents(raw: string): number {
  return pesosToCents(parseFloat(raw) || 0);
}

export function getProductStockStatus(product: ProductItem) {
  const isTracked = product.trackInventory !== false;
  const minAlert = product.minStockAlert ?? 5;
  const isOut = isTracked && product.stock <= 0;
  const isLow = isTracked && product.stock > 0 && product.stock <= minAlert;
  return {
    isTracked,
    isOut,
    isLow,
    isLowOrOut: isOut || isLow,
  };
}
