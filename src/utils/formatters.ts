/**
 * Utilidades centralizadas de formateo monetario y temporal para locale es-AR.
 */

export function formatPesos(value: number, decimals = 2): string {
  const safe = Number.isFinite(value) ? value : 0;
  return safe.toLocaleString('es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function centsToPesos(cents: number): number {
  return Number(((cents || 0) / 100).toFixed(2));
}

export function pesosToCents(pesos: number): number {
  return Math.round((pesos || 0) * 100);
}

export function formatDateTimeAR(input: string | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  return date.toLocaleString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateAR(input: string | Date): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input);
  return date.toLocaleDateString('es-AR');
}
