import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BusinessIntelligenceData,
  CashOperationRecord,
  CashRegisterRecord,
  ProductItem,
} from '../../../types/domain.types';
import {
  CatalogApi,
  SalesApi,
  TreasuryApi,
} from '../../../services/api.service';
import { getErrorMessage } from '../../../utils/error-handler';
import { subscribeCompanyChange } from '../../../utils/tenant-events';
import { getProductStockStatus } from '../../products/utils/product-price';

export type BiActiveTab = 'BI' | 'SUPERVISION';
export type BiTimeRange = 'today' | '7d' | '30d' | 'all';
export type BiBranchFilter = 'ALL' | 'LOCALES' | 'CARRERAS';

export function useBiDashboard(token: string) {
  const [activeTab, setActiveTab] = useState<BiActiveTab>('BI');
  const [timeRange, setTimeRange] = useState<BiTimeRange>('7d');
  const [branchFilter, setBranchFilter] = useState<BiBranchFilter>('ALL');
  const [biData, setBiData] = useState<BusinessIntelligenceData | null>(null);
  const [openRegisters, setOpenRegisters] = useState<CashRegisterRecord[]>([]);
  const [operations, setOperations] = useState<CashOperationRecord[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [biRes, regRes, opsRes, prodRes] = await Promise.all([
        SalesApi.getBusinessIntelligence(token, timeRange, branchFilter),
        TreasuryApi.listRegisters(token, '').catch(() => []),
        TreasuryApi.listOperations(token, '').catch(() => []),
        CatalogApi.listProducts(token, { includeInactive: false }).catch(
          () => [],
        ),
      ]);
      setBiData(biRes);
      setOpenRegisters(regRes.filter((r) => r.status === 'ABIERTA'));
      setOperations(opsRes);
      setProducts(prodRes);
      setLastUpdated(
        new Date().toLocaleTimeString('es-AR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      );
    } catch (err: unknown) {
      setError(
        getErrorMessage(
          err,
          'Error al sincronizar datos de Inteligencia de Negocios.',
        ),
      );
    } finally {
      setLoading(false);
    }
  }, [token, timeRange, branchFilter]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const loadAllDataRef = useRef(loadAllData);
  loadAllDataRef.current = loadAllData;

  useEffect(() => {
    return subscribeCompanyChange(() => {
      void loadAllDataRef.current();
    });
  }, []);

  const handleCloseRegisterAdmin = useCallback(
    async (registerId: string, cashierName: string) => {
      if (
        !window.confirm(
          `¿Desea realizar el cierre administrativo de la caja de "${cashierName}"?`,
        )
      ) {
        return;
      }
      try {
        await TreasuryApi.closeRegister(token, registerId);
        await loadAllData();
      } catch (err: unknown) {
        const msg = getErrorMessage(err, '');
        setError(
          msg
            ? `Error al cerrar caja: ${msg}`
            : 'No se pudo cerrar la caja seleccionada.',
        );
      }
    },
    [token, loadAllData],
  );

  const todayExpenses = useMemo(
    () =>
      operations.filter(
        (op) => op.type === 'GASTO' || op.type === 'EGRESO_EXTRAORDINARIO',
      ),
    [operations],
  );

  const lowStockProducts = useMemo(
    () =>
      products
        .filter((p) => p.isActive && getProductStockStatus(p).isLowOrOut)
        .sort((a, b) => a.stock - b.stock),
    [products],
  );

  return {
    activeTab,
    setActiveTab,
    timeRange,
    setTimeRange,
    branchFilter,
    setBranchFilter,
    biData,
    openRegisters,
    todayExpenses,
    lowStockProducts,
    loading,
    error,
    lastUpdated,
    loadAllData,
    handleCloseRegisterAdmin,
  };
}
