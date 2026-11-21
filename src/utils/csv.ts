/**
 * Generador y descargador estándar de archivos CSV con BOM UTF-8 compatible con Excel.
 */

export type CsvCell = string | number | boolean | null | undefined;

export function escapeCsvCell(value: CsvCell): string {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

export interface DownloadCsvOptions {
  filename: string;
  headers?: CsvCell[];
  rows: CsvCell[][];
  preambleRows?: CsvCell[][];
  delimiter?: ';' | ',';
}

export function downloadCsv({
  filename,
  headers,
  rows,
  preambleRows = [],
  delimiter = ';',
}: DownloadCsvOptions): void {
  const allRows: CsvCell[][] = [
    ...preambleRows,
    ...(headers ? [headers] : []),
    ...rows,
  ];

  const csvBody =
    '\uFEFF' +
    allRows
      .map((row) => row.map(escapeCsvCell).join(delimiter))
      .join('\n');

  const blob = new Blob([csvBody], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
