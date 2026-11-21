import React from 'react';
import { Percent } from 'lucide-react';
import {
  SaleRecord,
  UserProfile,
  UserRecord,
} from '../../../types/domain.types';
import {
  centsToPesos,
  formatDateTimeAR,
  formatPesos,
} from '../../../utils/formatters';
import { SaleAfipBadge } from './SaleAfipBadge';

interface SalesHistoryMobileListProps {
  sales: SaleRecord[];
  sellerMap: Map<string, UserRecord>;
  user: UserProfile;
  loading: boolean;
  activeRegisterOnly: boolean;
}

export const SalesHistoryMobileList: React.FC<SalesHistoryMobileListProps> = ({
  sales,
  sellerMap,
  user,
  loading,
  activeRegisterOnly,
}) => {
  return (
    <div className="md:hidden space-y-2">
      {loading ? (
        <div className="p-6 text-center text-xs text-slate-600">
          Consultando ventas en MongoDB Atlas...
        </div>
      ) : sales.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-600 bg-white border border-slate-200 rounded space-y-1">
          <p className="font-bold text-slate-800">
            {activeRegisterOnly
              ? 'No hay ventas en la caja abierta actual (o la caja ya fue cerrada).'
              : 'No se encontraron ventas para el filtro seleccionado.'}
          </p>
          {activeRegisterOnly && (
            <p className="text-[11px] text-slate-500">
              Al cerrar la caja, los montos activos se reinician a $0.00. Para
              consultar ventas anteriores de cajas cerradas, pulsa en{' '}
              <strong>Historial Completo</strong>.
            </p>
          )}
        </div>
      ) : (
        sales.map((sale, idx) => {
          const seller = sale.cashierSnapshot || sellerMap.get(sale.cashierId);
          const totalPesos = centsToPesos(sale.totalCents);
          return (
            <div
              key={sale._id}
              className={`rounded border border-[#80AED8] p-3 text-xs shadow-sm ${
                idx % 2 === 0 ? 'bg-[#E5E5F7]' : 'bg-[#F4F4FB]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-extrabold text-[#1B5E91]">
                    {sale.receiptNumber}
                  </span>
                  <SaleAfipBadge afipInvoice={sale.afipInvoice} variant="mobile" />
                  <p className="text-[11px] text-slate-600">
                    {formatDateTimeAR(sale.createdAt)}
                  </p>
                </div>
                <span className="text-sm font-extrabold text-emerald-800">
                  ${formatPesos(totalPesos)}
                </span>
              </div>

              <div className="mt-2 space-y-1 border-t border-slate-300/70 pt-2">
                <p>
                  <strong className="text-[#1B5E91]">Vendedor:</strong>{' '}
                  {seller?.fullName || user.fullName}{' '}
                  <span className="rounded bg-[#DCEAF7] px-1.5 py-0.5 text-[10px] font-bold text-[#1B5E91]">
                    {seller?.branch || user.branch || 'LOCALES'}
                  </span>
                </p>
                <p>
                  <strong>Cliente:</strong>{' '}
                  {sale.customerSnapshot?.fullName || 'Consumidor Final'}
                  {sale.discountPercentageApplied > 0 && (
                    <span className="ml-1.5 inline-flex items-center gap-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      <Percent className="h-2.5 w-2.5" />
                      {sale.discountPercentageApplied}% CRM
                    </span>
                  )}
                </p>
                <p className="text-[11px] text-slate-700">
                  <strong>Artículos:</strong>{' '}
                  {sale.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
