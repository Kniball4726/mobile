import React from 'react';
import { Ban, Percent, Printer } from 'lucide-react';
import { useBranding } from '../../../context/BrandingContext';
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
import { printThermalReceipt } from '../../../utils/receipt-printer';
import { SaleAfipBadge } from './SaleAfipBadge';

interface SalesHistoryMobileListProps {
  sales: SaleRecord[];
  sellerMap: Map<string, UserRecord>;
  user: UserProfile;
  loading: boolean;
  activeRegisterOnly: boolean;
  canCancel?: boolean;
  cancellingId?: string | null;
  onCancelSale?: (sale: SaleRecord) => void;
}

export const SalesHistoryMobileList: React.FC<SalesHistoryMobileListProps> = ({
  sales,
  sellerMap,
  user,
  loading,
  activeRegisterOnly,
  canCancel = false,
  cancellingId = null,
  onCancelSale,
}) => {
  const { branding } = useBranding();

  const handlePrint = (sale: SaleRecord) => {
    const seller = sale.cashierSnapshot || sellerMap.get(sale.cashierId);
    printThermalReceipt({
      brandName: branding.companyName || 'JustiMobile',
      legalName: branding.legalName || undefined,
      cuit: branding.cuit || null,
      branch: seller?.branch || user.branch || 'LOCALES',
      receiptNumber: sale.receiptNumber,
      dateFormatted: formatDateTimeAR(sale.createdAt),
      customerLabel: sale.customerSnapshot?.fullName || 'Consumidor Final',
      cashierName: seller?.fullName || user.fullName,
      items: sale.items.map((i) => ({
        name: i.name,
        sku: i.sku,
        quantity: i.quantity,
        unitPricePesos: centsToPesos(i.unitPriceCents),
        lineTotalPesos: centsToPesos(i.lineSubtotalCents),
      })),
      discountApplied: sale.discountPercentageApplied,
      totalPesos: centsToPesos(sale.totalCents),
      payments: (sale.payments || []).map((p) => ({
        label: p.reference || p.method,
        amountPesos: centsToPesos(p.amountCents),
      })),
      afipInvoice: sale.afipCreditNote ?? sale.afipInvoice ?? null,
    });
  };
  return (
    <div className="md:hidden space-y-2">
      {loading ? (
        <div
          role="status"
          aria-live="polite"
          className="p-6 text-center text-xs text-slate-600"
        >
          Consultando ventas…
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
                  <SaleAfipBadge
                    afipInvoice={sale.afipInvoice}
                    afipCreditNote={sale.afipCreditNote}
                    variant="mobile"
                  />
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
                <div className="pt-1.5 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handlePrint(sale)}
                    className="px-2.5 py-1 rounded border border-[#1B5E91] bg-white text-[#1B5E91] font-bold text-[11px] inline-flex items-center gap-1"
                  >
                    <Printer className="h-3 w-3" />
                    <span>Ticket / PDF</span>
                  </button>
                  {canCancel && sale.status === 'COMPLETED' && onCancelSale && (
                    <button
                      type="button"
                      disabled={cancellingId === sale._id}
                      onClick={() => onCancelSale(sale)}
                      className="px-2.5 py-1 rounded border border-red-400 bg-white text-red-700 font-bold text-[11px] inline-flex items-center gap-1 disabled:opacity-50"
                    >
                      <Ban className="h-3 w-3" />
                      <span aria-live="polite">
                        {cancellingId === sale._id ? 'Anulando…' : 'Anular'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
