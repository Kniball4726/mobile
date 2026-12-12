import React from 'react';
import {
  CheckCircle2,
  WifiOff,
  AlertTriangle,
  ExternalLink,
  RefreshCw,
  Printer,
  Share2,
} from 'lucide-react';
import { useBranding } from '../../../context/BrandingContext';
import { formatDateTimeAR, formatPesos } from '../../../utils/formatters';
import {
  buildWhatsAppReceiptUrl,
  PrintableReceiptData,
  printThermalReceipt,
} from '../../../utils/receipt-printer';
import { PosLastReceipt } from '../hooks/usePosCheckout';

interface PosReceiptAlertProps {
  lastReceipt: PosLastReceipt | null;
  cashierName?: string;
  retryingAfip?: boolean;
  onRetryAfip?: () => void;
}

const CBTE_LABELS: Record<number, string> = {
  1: 'Factura A',
  6: 'Factura B',
  11: 'Factura C',
};

function formatAfipVto(vto: string): string {
  if (!/^\d{8}$/.test(vto)) return vto;
  return `${vto.slice(6, 8)}/${vto.slice(4, 6)}/${vto.slice(0, 4)}`;
}

export const PosReceiptAlert: React.FC<PosReceiptAlertProps> = ({
  lastReceipt,
  cashierName,
  retryingAfip = false,
  onRetryAfip,
}) => {
  const { branding } = useBranding();
  if (!lastReceipt) return null;

  const printableData: PrintableReceiptData = {
    brandName: branding.companyName || 'JustiMobile',
    legalName: branding.legalName || undefined,
    cuit: branding.cuit || null,
    branch: lastReceipt.branch,
    receiptNumber: lastReceipt.receiptNumber,
    dateFormatted:
      lastReceipt.createdAtFormatted || formatDateTimeAR(new Date()),
    customerLabel: lastReceipt.customerLabel || 'Consumidor Final',
    cashierName,
    items: lastReceipt.items || [],
    discountApplied: lastReceipt.discountApplied,
    totalPesos: lastReceipt.totalPesos,
    changeDuePesos: lastReceipt.changeDuePesos,
    payments: lastReceipt.payments || [
      { label: 'Pago POS', amountPesos: lastReceipt.totalPesos },
    ],
    isOffline: lastReceipt.isOffline,
    afipInvoice: lastReceipt.afipInvoice ?? null,
  };

  const receiptActions = (
    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={() => printThermalReceipt(printableData)}
        className="px-2.5 py-1 rounded border border-[#1B5E91] bg-white dark:bg-slate-800 text-[#1B5E91] dark:text-sky-300 font-bold text-[11px] hover:bg-sky-50 dark:hover:bg-slate-700 inline-flex items-center gap-1"
      >
        <Printer className="h-3.5 w-3.5" />
        <span>Ticket / PDF</span>
      </button>
      <a
        href={buildWhatsAppReceiptUrl(printableData)}
        target="_blank"
        rel="noopener noreferrer"
        className="px-2.5 py-1 rounded border border-emerald-600 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 font-bold text-[11px] hover:bg-emerald-50 dark:hover:bg-emerald-950/40 inline-flex items-center gap-1"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );

  if (lastReceipt.isOffline) {
    return (
      <div className="p-3 rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 shadow-sm">
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="flex items-start sm:items-center gap-2.5"
        >
          <WifiOff
            aria-hidden="true"
            className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0 animate-pulse motion-reduce:animate-none"
          />
          <div>
            <span className="font-bold uppercase tracking-wider text-[11px] text-amber-800 dark:text-amber-300">
              [Modo Offline Parcial] Venta Guardada en Dispositivo:
            </span>{' '}
            Comprobante provisional{' '}
            <span className="font-mono font-bold bg-amber-200/80 dark:bg-amber-900 px-1 py-0.5 rounded">
              {lastReceipt.receiptNumber}
            </span>{' '}
            por{' '}
            <strong className="font-bold">
              ${formatPesos(lastReceipt.totalPesos)}
            </strong>
            {lastReceipt.changeDuePesos && lastReceipt.changeDuePesos > 0
              ? ` • Vuelto: $${formatPesos(lastReceipt.changeDuePesos)}`
              : ''}
            {lastReceipt.discountApplied > 0 &&
              ` (Descuento ${lastReceipt.discountApplied}% aplicado)`}
            {lastReceipt.cardPlan && ` • Plan: ${lastReceipt.cardPlan}`}.{' '}
            <span className="italic text-amber-700 dark:text-amber-300">
              Se sincronizará automáticamente al recuperar conexión.
            </span>
          </div>
        </div>
        {receiptActions}
      </div>
    );
  }

  const afip = lastReceipt.afipInvoice;

  return (
    <div className="space-y-2">
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="justi-alert-success flex flex-col gap-1.5"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="flex items-start sm:items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Venta Registrada (ACID):</strong> Comprobante{' '}
              <span className="font-mono font-bold">
                {lastReceipt.receiptNumber}
              </span>{' '}
              por{' '}
              <strong>
                ${formatPesos(lastReceipt.totalPesos)}
              </strong>
              {lastReceipt.changeDuePesos && lastReceipt.changeDuePesos > 0 ? (
                <>
                  {' '}•{' '}
                  <strong className="text-emerald-800 dark:text-emerald-300">
                    Vuelto: ${formatPesos(lastReceipt.changeDuePesos)}
                  </strong>
                </>
              ) : null}
              {lastReceipt.discountApplied > 0 &&
                ` (Descuento CRM ${lastReceipt.discountApplied}% consumido)`}
              {lastReceipt.cardPlan && (
                <>
                  {' '}• <strong>Plan Tarjeta:</strong> {lastReceipt.cardPlan}
                </>
              )}
              .
            </span>
          </div>
          {receiptActions}
        </div>

        {afip && (
          <div className="pl-6 pt-1 border-t border-emerald-300/60 dark:border-emerald-700/60 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
            <span className="font-bold">
              {CBTE_LABELS[afip.cbteTipo] || `Cbte ${afip.cbteTipo}`}{' '}
              <span className="font-mono">
                {String(afip.puntoVenta).padStart(4, '0')}-
                {String(afip.cbteNumero).padStart(8, '0')}
              </span>
            </span>
            <span>
              CAE: <strong className="font-mono">{afip.cae}</strong>
            </span>
            <span>
              Vto. CAE: <strong className="font-mono">{formatAfipVto(afip.caeVto)}</strong>
            </span>
            {afip.qrData && (
              <a
                href={afip.qrData}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#1B5E91] dark:text-sky-300 hover:underline"
              >
                <span>Verificar QR AFIP</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </div>

      {lastReceipt.afipError && !afip && (
        <div
          role="alert"
          className="p-2.5 rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 text-xs flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Comprobante fiscal AFIP pendiente:</strong>{' '}
              {lastReceipt.afipError}
            </span>
          </div>
          {onRetryAfip && lastReceipt.saleId && (
            <button
              type="button"
              disabled={retryingAfip}
              aria-busy={retryingAfip}
              onClick={onRetryAfip}
              className="px-2.5 py-1 rounded border border-amber-500 bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 font-bold text-[11px] hover:bg-amber-100 flex items-center gap-1 disabled:opacity-50"
            >
              <RefreshCw
                aria-hidden="true"
                className={`h-3 w-3 ${retryingAfip ? 'animate-spin motion-reduce:animate-none' : ''}`}
              />
              <span aria-live="polite">
                {retryingAfip ? 'Emitiendo…' : 'Reintentar AFIP'}
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
