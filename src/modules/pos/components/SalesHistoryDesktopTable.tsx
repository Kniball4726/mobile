import React from 'react';
import { Ban, Printer, Receipt } from 'lucide-react';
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

interface SalesHistoryDesktopTableProps {
  sales: SaleRecord[];
  sellerMap: Map<string, UserRecord>;
  user: UserProfile;
  activeRegisterOnly: boolean;
  loading: boolean;
  canCancel?: boolean;
  cancellingId?: string | null;
  onCancelSale?: (sale: SaleRecord) => void;
}

export const SalesHistoryDesktopTable: React.FC<SalesHistoryDesktopTableProps> = ({
  sales,
  sellerMap,
  user,
  activeRegisterOnly,
  loading,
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

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="hidden md:block border border-[#80AED8] bg-white p-6 text-center text-xs text-slate-600"
      >
        Consultando ventas…
      </div>
    );
  }

  return (
    <div className="hidden md:block border border-[#80AED8] bg-white overflow-x-auto">
      <div className="bg-[#4E8EC2] px-3 py-1.5 text-white flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 font-bold">
          <Receipt className="h-4 w-4" />
          Listado de Comprobantes de Venta ({sales.length})
        </span>
      </div>
      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
            <th className="py-2 px-2.5">Comprobante</th>
            <th className="py-2 px-2.5">Fecha / Hora</th>
            <th className="py-2 px-2.5">Vendedor</th>
            <th className="py-2 px-2.5">Sucursal</th>
            <th className="py-2 px-2.5">Cliente</th>
            <th className="py-2 px-2.5">Artículos Vendidos</th>
            <th className="py-2 px-2.5 text-center">Dto. CRM</th>
            <th className="py-2 px-2.5 text-right">Total Cobrado</th>
            <th className="py-2 px-2.5 text-center">Estado</th>
            <th className="py-2 px-2.5 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {sales.length === 0 ? (
            <tr className="bg-[#E5E5F7]">
              <td
                colSpan={10}
                className="py-6 px-3 text-center text-slate-600 space-y-1"
              >
                <p className="font-bold text-slate-800">
                  {activeRegisterOnly
                    ? 'No hay ventas en la caja abierta actual (o la caja ya fue cerrada).'
                    : 'No se encontraron ventas registradas para el filtro seleccionado.'}
                </p>
                {activeRegisterOnly && (
                  <p className="text-[11px] text-slate-500">
                    Al cerrar la caja, los montos activos se reinician a $0.00. Para
                    consultar ventas anteriores de cajas cerradas, pulsa en{' '}
                    <strong>Historial Completo</strong>.
                  </p>
                )}
              </td>
            </tr>
          ) : (
            sales.map((sale, idx) => {
              const seller = sale.cashierSnapshot || sellerMap.get(sale.cashierId);
              const totalPesos = centsToPesos(sale.totalCents);
              return (
                <tr
                  key={sale._id}
                  className={`border-b border-slate-200 ${
                    idx % 2 === 0
                      ? 'justi-table-row-even'
                      : 'justi-table-row-odd'
                  }`}
                >
                  <td className="py-2 px-2.5 font-mono font-bold text-[#1B5E91]">
                    <div>{sale.receiptNumber}</div>
                    <SaleAfipBadge
                      afipInvoice={sale.afipInvoice}
                      afipCreditNote={sale.afipCreditNote}
                      variant="desktop"
                    />
                  </td>
                  <td className="py-2 px-2.5 whitespace-nowrap">
                    {formatDateTimeAR(sale.createdAt)}
                  </td>
                  <td className="py-2 px-2.5 font-bold text-slate-900">
                    {seller?.fullName || user.fullName}
                  </td>
                  <td className="py-2 px-2.5">
                    <span className="rounded bg-[#DCEAF7] border border-[#9CC2E5] px-2 py-0.5 text-[10px] font-bold text-[#1B5E91]">
                      {seller?.branch || user.branch || 'LOCALES'}
                    </span>
                  </td>
                  <td className="py-2 px-2.5">
                    {sale.customerSnapshot?.fullName || 'Consumidor Final'}
                  </td>
                  <td className="py-2 px-2.5 max-w-xs truncate">
                    {sale.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                  </td>
                  <td className="py-2 px-2.5 text-center">
                    {sale.discountPercentageApplied > 0 ? (
                      <span className="rounded bg-emerald-100 border border-emerald-400 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                        {sale.discountPercentageApplied}%
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="py-2 px-2.5 text-right font-mono font-bold text-slate-900">
                    ${formatPesos(totalPesos)}
                  </td>
                  <td className="py-2 px-2.5 text-center">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        sale.status === 'COMPLETED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {sale.status === 'COMPLETED' ? 'COMPLETADA' : 'ANULADA'}
                    </span>
                  </td>
                  <td className="py-2 px-2.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handlePrint(sale)}
                        title="Imprimir / Guardar PDF del Ticket"
                        className="px-2 py-1 rounded border border-[#1B5E91] text-[#1B5E91] hover:bg-sky-50 font-bold text-[10px] inline-flex items-center gap-1"
                      >
                        <Printer className="h-3 w-3" />
                        <span>Ticket</span>
                      </button>
                      {canCancel && sale.status === 'COMPLETED' && onCancelSale && (
                        <button
                          type="button"
                          disabled={cancellingId === sale._id}
                          onClick={() => onCancelSale(sale)}
                          title="Anular venta (reversión ACID)"
                          className="px-2 py-1 rounded border border-red-400 text-red-700 hover:bg-red-50 font-bold text-[10px] inline-flex items-center gap-1 disabled:opacity-50"
                        >
                          <Ban className="h-3 w-3" />
                          <span aria-live="polite">
                            {cancellingId === sale._id ? 'Anulando…' : 'Anular'}
                          </span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
