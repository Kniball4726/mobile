import { SaleAfipInvoice } from '../types/domain.types';
import { generateQrSvg } from './qr-svg';

export interface PrintableReceiptItem {
  name: string;
  sku?: string;
  quantity: number;
  unitPricePesos: number;
  lineTotalPesos: number;
}

export interface PrintableReceiptPayment {
  label: string;
  amountPesos: number;
}

export interface PrintableReceiptData {
  brandName: string;
  legalName?: string;
  cuit?: string | null;
  branch?: string;
  receiptNumber: string;
  dateFormatted: string;
  customerLabel: string;
  cashierName?: string;
  items: PrintableReceiptItem[];
  subtotalPesos?: number;
  discountApplied?: number;
  totalPesos: number;
  changeDuePesos?: number;
  payments: PrintableReceiptPayment[];
  isOffline?: boolean;
  afipInvoice?: SaleAfipInvoice | null;
}

const CBTE_LABELS: Record<number, string> = {
  1: 'FACTURA A',
  3: 'NOTA DE CRÉDITO A',
  6: 'FACTURA B',
  8: 'NOTA DE CRÉDITO B',
  11: 'FACTURA C',
  13: 'NOTA DE CRÉDITO C',
};

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtMoney(n: number): string {
  return `$${n.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatAfipVto(vto: string): string {
  if (!/^\d{8}$/.test(vto)) return vto;
  return `${vto.slice(6, 8)}/${vto.slice(4, 6)}/${vto.slice(0, 4)}`;
}

/**
 * Genera y abre un ticket térmico (80mm / imprimible o exportable a PDF desde el navegador)
 * incluyendo el código QR fiscal de AFIP RG 4291 renderizado 100% localmente en SVG.
 */
export function printThermalReceipt(data: PrintableReceiptData): void {
  const win = window.open('', '_blank', 'width=380,height=680');
  if (!win) return;

  const afip = data.afipInvoice;
  let afipQrSvg = '';
  if (afip?.qrData) {
    try {
      afipQrSvg = generateQrSvg(afip.qrData, 2);
    } catch {
      afipQrSvg = '';
    }
  }

  const itemsRows = data.items
    .map(
      (item) => `
      <tr>
        <td style="padding:3px 0;">
          <div style="font-weight:700;">${esc(item.name)}</div>
          <div style="font-size:10px;color:#555;">${item.quantity} x ${fmtMoney(item.unitPricePesos)}</div>
        </td>
        <td style="text-align:right;font-weight:700;vertical-align:top;padding:3px 0;white-space:nowrap;">
          ${fmtMoney(item.lineTotalPesos)}
        </td>
      </tr>`,
    )
    .join('');

  const paymentsRows = data.payments
    .map(
      (p) => `
      <div style="display:flex;justify-content:space-between;font-size:11px;">
        <span>${esc(p.label)}</span>
        <strong>${fmtMoney(p.amountPesos)}</strong>
      </div>`,
    )
    .join('');

  const afipBlock = afip
    ? `
      <div style="border-top:1px dashed #333;margin-top:8px;padding-top:8px;text-align:center;">
        <div style="font-weight:800;font-size:12px;">
          ${esc(CBTE_LABELS[afip.cbteTipo] || `COMPROBANTE ${afip.cbteTipo}`)}
          ${String(afip.puntoVenta).padStart(4, '0')}-${String(afip.cbteNumero).padStart(8, '0')}
        </div>
        <div style="font-size:11px;margin-top:3px;">
          CAE: <strong>${esc(afip.cae)}</strong><br/>
          Vto. CAE: <strong>${esc(formatAfipVto(afip.caeVto))}</strong>
        </div>
        ${
          afipQrSvg
            ? `<div style="width:136px;height:136px;margin:8px auto 4px;">${afipQrSvg}</div>
               <div style="font-size:9px;color:#555;">Comprobante Autorizado AFIP / ARCA (RG 4291)</div>`
            : ''
        }
      </div>`
    : `<div style="border-top:1px dashed #333;margin-top:8px;padding-top:6px;text-align:center;font-size:10px;color:#555;">
         ${data.isOffline ? 'COMPROBANTE PROVISIONAL OFFLINE' : 'DOCUMENTO NO VÁLIDO COMO FACTURA'}
       </div>`;

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Ticket ${esc(data.receiptNumber)}</title>
  <style>
    @page { size: 80mm auto; margin: 4mm; }
    body {
      font-family: 'Courier New', Courier, monospace;
      width: 72mm;
      margin: 0 auto;
      color: #111;
      font-size: 12px;
      line-height: 1.35;
    }
    .center { text-align: center; }
    .divider { border-top: 1px dashed #333; margin: 7px 0; }
    table { width: 100%; border-collapse: collapse; }
    @media print {
      .no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="center">
    <div style="font-size:15px;font-weight:900;">${esc(data.brandName)}</div>
    ${data.legalName ? `<div style="font-size:10px;">${esc(data.legalName)}</div>` : ''}
    ${data.cuit ? `<div style="font-size:10px;">CUIT: ${esc(data.cuit)}</div>` : ''}
    ${data.branch ? `<div style="font-size:10px;">Sucursal: ${esc(data.branch)}</div>` : ''}
  </div>

  <div class="divider"></div>
  <div style="font-size:11px;">
    <div><strong>Ticket:</strong> ${esc(data.receiptNumber)}</div>
    <div><strong>Fecha:</strong> ${esc(data.dateFormatted)}</div>
    <div><strong>Cliente:</strong> ${esc(data.customerLabel)}</div>
    ${data.cashierName ? `<div><strong>Cajero:</strong> ${esc(data.cashierName)}</div>` : ''}
  </div>

  <div class="divider"></div>
  <table>
    <tbody>
      ${itemsRows || `<tr><td>Venta POS</td><td style="text-align:right;">${fmtMoney(data.totalPesos)}</td></tr>`}
    </tbody>
  </table>

  <div class="divider"></div>
  ${
    data.discountApplied && data.discountApplied > 0
      ? `<div style="display:flex;justify-content:space-between;font-size:11px;">
           <span>Descuento aplicado</span>
           <span>-${data.discountApplied}%</span>
         </div>`
      : ''
  }
  <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:900;margin-top:3px;">
    <span>TOTAL</span>
    <span>${fmtMoney(data.totalPesos)}</span>
  </div>

  <div style="margin-top:6px;">
    ${paymentsRows}
    ${
      data.changeDuePesos && data.changeDuePesos > 0
        ? `<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-top:3px;">
             <span>VUELTO</span>
             <span>${fmtMoney(data.changeDuePesos)}</span>
           </div>`
        : ''
    }
  </div>

  ${afipBlock}

  <div class="center" style="margin-top:10px;font-size:10px;">
    ¡Gracias por su compra!
  </div>

  <div class="no-print center" style="margin-top:14px;">
    <button onclick="window.print()" style="padding:8px 16px;font-weight:700;cursor:pointer;">
      Imprimir / Guardar PDF
    </button>
  </div>
  <script>
    window.addEventListener('load', function() {
      setTimeout(function() { window.print(); }, 250);
    });
  </script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}

export function buildWhatsAppReceiptUrl(data: PrintableReceiptData): string {
  const lines: string[] = [
    `*${data.brandName}* — Comprobante ${data.receiptNumber}`,
    `Fecha: ${data.dateFormatted}`,
    `Cliente: ${data.customerLabel}`,
    '',
  ];

  for (const item of data.items) {
    lines.push(`• ${item.quantity}x ${item.name} — ${fmtMoney(item.lineTotalPesos)}`);
  }

  lines.push('');
  if (data.discountApplied && data.discountApplied > 0) {
    lines.push(`Descuento aplicado: ${data.discountApplied}%`);
  }
  lines.push(`*TOTAL: ${fmtMoney(data.totalPesos)}*`);

  if (data.afipInvoice) {
    const afip = data.afipInvoice;
    const label = CBTE_LABELS[afip.cbteTipo] || `Cbte ${afip.cbteTipo}`;
    const num = `${String(afip.puntoVenta).padStart(4, '0')}-${String(afip.cbteNumero).padStart(8, '0')}`;
    lines.push(`${label} ${num} | CAE: ${afip.cae}`);
    if (afip.qrData) {
      lines.push(`Verificar AFIP: ${afip.qrData}`);
    }
  }

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
