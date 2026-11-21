import { CustomerItem } from '../../../types/domain.types';

export function hasAvailableDiscount(customer: CustomerItem): boolean {
  return Boolean(
    customer.activeDiscount?.isAvailable &&
      customer.activeDiscount?.percentage > 0,
  );
}

export function getCustomerCaptureDate(customer: CustomerItem): Date {
  return new Date(customer.activeDiscount?.assignedAt || customer.createdAt);
}

export function formatCustomerCaptureDate(customer: CustomerItem): string {
  return getCustomerCaptureDate(customer).toLocaleString('es-AR');
}

export function getCustomerDiscountStatusLabel(
  customer: CustomerItem,
): 'DISPONIBLE' | 'CONSUMIDO' | 'SIN DESCUENTO' {
  if (hasAvailableDiscount(customer)) {
    return 'DISPONIBLE';
  }
  return customer.activeDiscount?.consumedInSaleNumber
    ? 'CONSUMIDO'
    : 'SIN DESCUENTO';
}

export function getCustomerInternalNumber(index: number, base = 2575): number {
  return base + index;
}
