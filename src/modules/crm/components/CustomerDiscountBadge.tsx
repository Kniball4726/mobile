import React from 'react';
import { CheckCircle2, Percent } from 'lucide-react';
import { CustomerItem } from '../../../types/domain.types';
import { hasAvailableDiscount } from '../utils/customer-helpers';

interface CustomerDiscountBadgeProps {
  customer: CustomerItem;
  variant?: 'mobile' | 'desktop';
}

export const CustomerDiscountBadge: React.FC<CustomerDiscountBadgeProps> = ({
  customer,
  variant = 'desktop',
}) => {
  const available = hasAvailableDiscount(customer);
  const consumedIn = customer.activeDiscount?.consumedInSaleNumber;

  if (variant === 'mobile') {
    if (available) {
      return (
        <span className="inline-flex items-center gap-1 rounded bg-emerald-100 border border-emerald-400 px-2 py-0.5 text-xs font-bold text-emerald-900">
          <Percent className="h-3 w-3" />
          {customer.activeDiscount.percentage}% ACTIVO
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
        {consumedIn ? `Usado (${consumedIn})` : 'Sin descuento'}
      </span>
    );
  }

  if (available) {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-emerald-100 border border-emerald-500 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
        <CheckCircle2 className="h-3 w-3 text-emerald-700" />
        {customer.activeDiscount.percentage}% Disponible
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded bg-slate-200 px-2 py-0.5 text-[11px] text-slate-700">
      {consumedIn ? `Usado en ${consumedIn}` : '0% (Inactivo)'}
    </span>
  );
};
