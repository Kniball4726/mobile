import React from 'react';
import { CheckCircle2, WifiOff, AlertTriangle, ExternalLink, RefreshCw } from 'lucide-react';
import { SaleAfipInvoice } from '../../../types/domain.types';

interface PosReceiptAlertProps {
  lastReceipt: {
    saleId?: string;
    receiptNumber: string;
    totalPesos: number;
    discountApplied: number;
    cardPlan?: string;
    isOffline?: boolean;
    afipInvoice?: SaleAfipInvoice | null;
    afipError?: string | null;
  } | null;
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
  retryingAfip = false,
  onRetryAfip,
}) => {
  if (!lastReceipt) return null;

  if (lastReceipt.isOffline) {
    return (
      <div className="p-3 rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 text-xs flex items-start sm:items-center gap-2.5 shadow-sm">
        <WifiOff className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0 animate-pulse" />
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
            ${lastReceipt.totalPesos.toLocaleString('es-AR')}
          </strong>
          {lastReceipt.discountApplied > 0 &&
            ` (Descuento ${lastReceipt.discountApplied}% aplicado)`}
          {lastReceipt.cardPlan && ` • Plan: ${lastReceipt.cardPlan}`}.{' '}
          <span className="italic text-amber-700 dark:text-amber-300">
            Se sincronizará automáticamente con MongoDB Atlas en cuanto se restablezca la conexión a internet.
          </span>
        </div>
      </div>
    );
  }

  const afip = lastReceipt.afipInvoice;

  return (
    <div className="space-y-2">
      <div className="justi-alert-success flex flex-col gap-1.5">
        <div className="flex items-start sm:items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5 sm:mt-0" />
          <span>
            <strong>Venta Registrada (ACID):</strong> Comprobante{' '}
            <span className="font-mono font-bold">
              {lastReceipt.receiptNumber}
            </span>{' '}
            por{' '}
            <strong>
              ${lastReceipt.totalPesos.toLocaleString('es-AR')}
            </strong>
            {lastReceipt.discountApplied > 0 &&
              ` (Descuento CRM ${lastReceipt.discountApplied}% consumido automáticamente)`}
            {lastReceipt.cardPlan && (
              <>
                {' '}• <strong>Plan Tarjeta:</strong> {lastReceipt.cardPlan}
              </>
            )}
            .
          </span>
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
        <div className="p-2.5 rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 text-xs flex flex-wrap items-center justify-between gap-2">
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
              onClick={onRetryAfip}
              className="px-2.5 py-1 rounded border border-amber-500 bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 font-bold text-[11px] hover:bg-amber-100 flex items-center gap-1 disabled:opacity-50"
            >
              <RefreshCw className={`h-3 w-3 ${retryingAfip ? 'animate-spin' : ''}`} />
              <span>{retryingAfip ? 'Emitiendo...' : 'Reintentar AFIP'}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
