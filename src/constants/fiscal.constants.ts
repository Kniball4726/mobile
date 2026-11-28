/**
 * Constantes y utilidades fiscales compartidas para comprobantes AFIP / ARCA.
 */

export const AFIP_CBTE_OPTIONS: Array<{ value: number; label: string }> = [
  { value: 6, label: 'Factura B (Código 6 — Consumidor Final)' },
  { value: 11, label: 'Factura C (Código 11 — Monotributo)' },
  { value: 1, label: 'Factura A (Código 1 — Resp. Inscripto)' },
];

export const AFIP_CBTE_LABELS: Record<number, string> = {
  1: 'Factura A',
  6: 'Factura B',
  11: 'Factura C',
};

export const IVA_CONDITION_LABELS: Record<string, string> = {
  CONSUMIDOR_FINAL: 'Consumidor Final',
  MONOTRIBUTO: 'Monotributo',
  RESPONSABLE_INSCRIPTO: 'Resp. Inscripto',
  EXENTO: 'Sujeto Exento',
};

export function formatIvaConditionLabel(condition?: string | null): string {
  return (condition && IVA_CONDITION_LABELS[condition]) || 'Consumidor Final';
}

export const POS_COMPROBANTE_OPTIONS: string[] = [
  'Nota de Venta',
  'Factura B',
  'Factura A',
  'Factura C',
  'Ticket X',
];

export function getComprobanteLetter(comprobante: string): string {
  if (comprobante.includes(' A')) return 'A';
  if (comprobante.includes(' B')) return 'B';
  if (comprobante.includes(' C')) return 'C';
  return 'NV';
}

export function getCbteTipoFromComprobante(
  comprobante: string,
): number | undefined {
  if (comprobante === 'Factura A') return 1;
  if (comprobante === 'Factura B') return 6;
  if (comprobante === 'Factura C') return 11;
  return undefined;
}
