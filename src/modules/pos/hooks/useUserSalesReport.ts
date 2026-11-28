import { useCallback, useEffect, useMemo, useState } from 'react';
import { SalesApi, UsersApi } from '../../../services/api.service';
import {
  SaleRecord,
  UserProfile,
  UserRecord,
} from '../../../types/domain.types';
import { downloadCsv } from '../../../utils/csv';
import { getErrorMessage } from '../../../utils/error-handler';
import { centsToPesos, formatDateTimeAR } from '../../../utils/formatters';

export interface UserSalesSummary {
  count: number;
  totalPesos: number;
  totalDiscountPesos: number;
}

const SALES_PAGE_SIZE = 50;

export function useUserSalesReport(token: string, user: UserProfile) {
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [sellers, setSellers] = useState<UserRecord[]>([]);
  const [selectedCashierId, setSelectedCashierIdState] = useState<string>('');
  const [activeRegisterOnly, setActiveRegisterOnlyState] = useState<boolean>(true);
  const [fromDate, setFromDateState] = useState<string>('');
  const [toDate, setToDateState] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const isAdminOrMaster = user.role === 'ADMIN' || user.role === 'MASTER';

  const setSelectedCashierId = useCallback((id: string) => {
    setSelectedCashierIdState(id);
    setPage(1);
  }, []);

  const setActiveRegisterOnly = useCallback((val: boolean) => {
    setActiveRegisterOnlyState(val);
    setPage(1);
  }, []);

  const setFromDate = useCallback((val: string) => {
    setFromDateState(val);
    if (val) setActiveRegisterOnlyState(false);
    setPage(1);
  }, []);

  const setToDate = useCallback((val: string) => {
    setToDateState(val);
    if (val) setActiveRegisterOnlyState(false);
    setPage(1);
  }, []);

  const clearDates = useCallback(() => {
    setFromDateState('');
    setToDateState('');
    setPage(1);
  }, []);

  useEffect(() => {
    if (!isAdminOrMaster) return;
    UsersApi.listUsers(token)
      .then((list) => {
        setSellers(list.filter((u) => u.role === 'CASHIER'));
      })
      .catch(() => {
        // ignore
      });
  }, [token, isAdminOrMaster]);

  const loadSales = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const fromIso = fromDate
        ? new Date(`${fromDate}T00:00:00`).toISOString()
        : undefined;
      const toIso = toDate
        ? new Date(`${toDate}T23:59:59.999`).toISOString()
        : undefined;
      const list = await SalesApi.listSales(
        token,
        isAdminOrMaster ? selectedCashierId : undefined,
        SALES_PAGE_SIZE,
        activeRegisterOnly,
        {
          from: fromIso,
          to: toIso,
          page,
        },
      );
      setSales(list);
    } catch (err: unknown) {
      setError(
        getErrorMessage(
          err,
          'Error al consultar el historial de ventas por usuario.',
        ),
      );
    } finally {
      setLoading(false);
    }
  }, [
    token,
    isAdminOrMaster,
    selectedCashierId,
    activeRegisterOnly,
    fromDate,
    toDate,
    page,
  ]);

  useEffect(() => {
    loadSales();
  }, [loadSales]);

  const sellerMap = useMemo(() => {
    const map = new Map<string, UserRecord>();
    sellers.forEach((s) => map.set(s._id, s));
    return map;
  }, [sellers]);

  const filteredSales = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sales;
    return sales.filter((s) => {
      const cashierName =
        s.cashierSnapshot?.fullName ||
        sellerMap.get(s.cashierId)?.fullName ||
        '';
      const customerName = s.customerSnapshot?.fullName || 'Consumidor Final';
      return (
        s.receiptNumber.toLowerCase().includes(q) ||
        cashierName.toLowerCase().includes(q) ||
        customerName.toLowerCase().includes(q)
      );
    });
  }, [sales, searchQuery, sellerMap]);

  const summary = useMemo<UserSalesSummary>(() => {
    const completed = filteredSales.filter((s) => s.status === 'COMPLETED');
    const totalPesos = centsToPesos(
      completed.reduce((acc, s) => acc + s.totalCents, 0),
    );
    const totalDiscountPesos = centsToPesos(
      completed.reduce((acc, s) => acc + (s.discountCents || 0), 0),
    );
    return {
      count: completed.length,
      totalPesos,
      totalDiscountPesos,
    };
  }, [filteredSales]);

  const exportCsv = useCallback(() => {
    const headers = [
      'Comprobante',
      'Fecha_Hora',
      'Vendedor',
      'Sucursal',
      'Cliente',
      'Articulos',
      'Descuento_CRM_%',
      'Total_Pesos',
      'Estado',
    ];
    const rows = filteredSales.map((s) => {
      const seller = s.cashierSnapshot || sellerMap.get(s.cashierId) || null;
      const itemsText = s.items
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(' | ');
      return [
        s.receiptNumber,
        formatDateTimeAR(s.createdAt),
        seller?.fullName || user.fullName,
        seller?.branch || user.branch || 'LOCALES',
        s.customerSnapshot?.fullName || 'Consumidor Final',
        itemsText,
        s.discountPercentageApplied || 0,
        centsToPesos(s.totalCents).toFixed(2),
        s.status,
      ];
    });

    downloadCsv({
      filename: `ventas_por_usuario_${new Date().toISOString().slice(0, 10)}.csv`,
      headers,
      rows,
    });
  }, [filteredSales, sellerMap, user.fullName, user.branch]);

  const cancelSale = useCallback(
    async (sale: SaleRecord) => {
      if (!isAdminOrMaster || sale.status === 'CANCELLED') return;
      const reason = window.prompt(
        `Motivo de anulación para el comprobante ${sale.receiptNumber}:`,
        'Anulación solicitada por administración',
      );
      if (reason === null) return;

      setCancellingId(sale._id);
      setError(null);
      setActionMsg(null);
      try {
        const res = await SalesApi.cancelSale(
          token,
          sale._id,
          reason.trim() || undefined,
        );
        const ncCae = res.sale?.afipCreditNote?.cae;
        setActionMsg(
          ncCae
            ? `Venta ${sale.receiptNumber} anulada y Nota de Crédito AFIP emitida (CAE: ${ncCae}).`
            : res.afipCreditNoteError
              ? `Venta ${sale.receiptNumber} anulada (Nota de Crédito AFIP pendiente: ${res.afipCreditNoteError}).`
              : `Venta ${sale.receiptNumber} anulada con reversión ACID de stock y caja.`,
        );
        await loadSales();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'No se pudo anular la venta.'));
      } finally {
        setCancellingId(null);
      }
    },
    [isAdminOrMaster, loadSales, token],
  );

  const hasNextPage = sales.length >= SALES_PAGE_SIZE;

  return {
    isAdminOrMaster,
    sellers,
    sellerMap,
    selectedCashierId,
    setSelectedCashierId,
    activeRegisterOnly,
    setActiveRegisterOnly,
    fromDate,
    setFromDate,
    toDate,
    setToDate,
    clearDates,
    page,
    setPage,
    hasNextPage,
    searchQuery,
    setSearchQuery,
    loading,
    cancellingId,
    error,
    actionMsg,
    filteredSales,
    summary,
    loadSales,
    exportCsv,
    cancelSale,
  };
}
