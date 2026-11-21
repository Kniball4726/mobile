import { BusinessIntelligenceData } from '../../../types/domain.types';
import { CsvCell, downloadCsv } from '../../../utils/csv';

export function exportBiDashboardCsv(
  biData: BusinessIntelligenceData,
  companyName?: string,
): void {
  const rows: CsvCell[][] = [
    [
      `REPORTE EJECUTIVO DE INTELIGENCIA DE NEGOCIOS - ${(companyName || 'SISTEMA POS & CRM').toUpperCase()}`,
    ],
    ['Fecha y Hora de Generación', new Date().toLocaleString('es-AR')],
    ['Rango Temporal', biData.timeRange],
    ['Sucursal Filtrada', biData.branch],
    [],
    ['1. RESUMEN EJECUTIVO (KPIS)'],
    ['Facturación Neta Total', `$${biData.summary.totalRevenuePesos}`],
    ['Cantidad de Tickets Cerrados', biData.summary.totalTransactions],
    ['Ticket Promedio (AOV)', `$${biData.summary.averageTicketPesos}`],
    ['Total Artículos Vendidos', biData.summary.totalItemsSold],
    ['Total Descuentos Bonificados', `$${biData.summary.totalDiscountsPesos}`],
    ['Total Gastos de Mostrador', `$${biData.summary.totalExpensesPesos}`],
    ['Flujo Operativo Neto', `$${biData.summary.operatingCashFlowPesos}`],
    [
      'Ratio Pagos Digitales (QR/Tarjetas)',
      `${biData.summary.digitalPaymentRatio}%`,
    ],
    [],
    ['2. MIX DE COBRANZA Y FORMAS DE PAGO'],
    [
      'Medio / Canal',
      'Total Facturado $',
      'Cantidad Tickets',
      '% Participación',
    ],
    ...biData.paymentMix.map((p) => [
      p.label,
      p.totalPesos,
      p.count,
      `${p.percentage}%`,
    ]),
    [],
    ['3. TOP SUPLEMENTOS MAS VENDIDOS'],
    [
      'SKU',
      'Producto',
      'Unidades Vendidas',
      'Recaudación Total $',
      '% Facturación',
    ],
    ...biData.topProducts.map((p) => [
      p.sku,
      p.name,
      p.unitsSold,
      p.totalRevenuePesos,
      `${p.sharePercentage}%`,
    ]),
    [],
    ['4. BENCHMARK COMPARATIVO POR SUCURSAL'],
    [
      'Sucursal',
      'Facturación $',
      'Cantidad Tickets',
      'Ticket Promedio $',
      '% Participación',
    ],
    [
      'LOCALES',
      biData.branchBenchmark.locales.totalPesos,
      biData.branchBenchmark.locales.transactions,
      biData.branchBenchmark.locales.averageTicketPesos,
      `${biData.branchBenchmark.locales.sharePercentage}%`,
    ],
    [
      'CARRERAS',
      biData.branchBenchmark.carreras.totalPesos,
      biData.branchBenchmark.carreras.transactions,
      biData.branchBenchmark.carreras.averageTicketPesos,
      `${biData.branchBenchmark.carreras.sharePercentage}%`,
    ],
    [],
    ['5. LEADERBOARD DE VENDEDORES / CAJEROS'],
    [
      'Vendedor',
      'Email',
      'Sucursal',
      'Tickets',
      'Total Facturado $',
      'Ticket Promedio $',
    ],
    ...biData.staffLeaderboard.map((s) => [
      s.fullName,
      s.email,
      s.branch,
      s.transactionsCount,
      s.totalSalesPesos,
      s.averageTicketPesos,
    ]),
  ];

  downloadCsv({
    filename: `JustiMobile_BI_${biData.timeRange}_${new Date().toISOString().slice(0, 10)}.csv`,
    rows,
    delimiter: ';',
  });
}
