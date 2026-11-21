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

export function useUserSalesReport(token: string, user: UserProfile) {
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [sellers, setSellers] = useState<UserRecord[]>([]);
  const [selectedCashierId, setSelectedCashierId] = useState<string>('');
  const [activeRegisterOnly, setActiveRegisterOnly] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isAdminOrMaster = user.role === 'ADMIN' || user.role === 'MASTER';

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
      const list = await SalesApi.listSales(
        token,
        isAdminOrMaster ? selectedCashierId : undefined,
        100,
        activeRegisterOnly,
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
  }, [token, isAdminOrMaster, selectedCashierId, activeRegisterOnly]);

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

  return {
    isAdminOrMaster,
    sellers,
    sellerMap,
    selectedCashierId,
    setSelectedCashierId,
    activeRegisterOnly,
    setActiveRegisterOnly,
    searchQuery,
    setSearchQuery,
    loading,
    error,
    filteredSales,
    summary,
    loadSales,
    exportCsv,
  };
}
