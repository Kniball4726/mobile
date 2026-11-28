import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  History,
  Package,
  PackagePlus,
  RefreshCw,
  Search,
} from 'lucide-react';
import { JustiFooter } from '../../components/JustiFooter';
import { CatalogApi, InventoryApi } from '../../services/api.service';
import {
  InventoryMovementRecord,
  InventoryMovementType,
} from '../../services/api/inventory.api';
import { ProductItem } from '../../types/domain.types';
import { getErrorMessage } from '../../utils/error-handler';
import { centsToPesos } from '../../utils/formatters';
import { ProductKardexModal } from './components/ProductKardexModal';
import { StockAdjustModal } from './components/StockAdjustModal';

interface InventarioViewProps {
  token: string;
  onInventoryUpdated?: () => void;
}

export const InventarioView: React.FC<InventarioViewProps> = ({
  token,
  onInventoryUpdated,
}) => {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [adjustProduct, setAdjustProduct] = useState<ProductItem | null>(null);
  const [savingAdjust, setSavingAdjust] = useState(false);

  const [kardexProduct, setKardexProduct] = useState<ProductItem | null>(null);
  const [kardexMovements, setKardexMovements] = useState<
    InventoryMovementRecord[]
  >([]);
  const [kardexType, setKardexType] = useState<InventoryMovementType | ''>('');
  const [kardexFrom, setKardexFrom] = useState('');
  const [kardexTo, setKardexTo] = useState('');
  const [kardexPage, setKardexPage] = useState(1);
  const [loadingKardex, setLoadingKardex] = useState(false);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await CatalogApi.listProducts(token, {
        includeInactive: false,
      });
      setProducts(list);
    } catch (err) {
      setError(getErrorMessage(err, 'No se pudo cargar el inventario.'));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const stats = useMemo(() => {
    let lowStockCount = 0;
    let outOfStockCount = 0;
    let totalUnits = 0;
    let totalValuationPesos = 0;

    for (const p of products) {
      if (p.trackInventory === false) continue;
      const minAlert = p.minStockAlert ?? 5;
      totalUnits += p.stock;
      totalValuationPesos += p.stock * centsToPesos(p.costCents ?? p.priceCents);
      if (p.stock === 0) outOfStockCount++;
      if (p.stock <= minAlert) lowStockCount++;
    }

    return {
      totalSkus: products.length,
      lowStockCount,
      outOfStockCount,
      totalUnits,
      totalValuationPesos,
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (onlyLowStock && p.stock > (p.minStockAlert ?? 5)) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.barcode && p.barcode.toLowerCase().includes(q))
      );
    });
  }, [products, search, onlyLowStock]);

  const fetchKardexMovements = useCallback(
    async (
      productId: string,
      opts: {
        type: InventoryMovementType | '';
        from: string;
        to: string;
        page: number;
      },
    ) => {
      setLoadingKardex(true);
      try {
        const list = await InventoryApi.getProductMovements(token, productId, {
          type: opts.type,
          from: opts.from
            ? new Date(`${opts.from}T00:00:00`).toISOString()
            : undefined,
          to: opts.to
            ? new Date(`${opts.to}T23:59:59.999`).toISOString()
            : undefined,
          page: opts.page,
          limit: 30,
        });
        setKardexMovements(list);
      } catch (err) {
        setError(getErrorMessage(err, 'Error consultando el Kardex del producto.'));
      } finally {
        setLoadingKardex(false);
      }
    },
    [token],
  );

  const handleOpenKardex = async (product: ProductItem) => {
    setKardexProduct(product);
    setKardexMovements([]);
    setKardexType('');
    setKardexFrom('');
    setKardexTo('');
    setKardexPage(1);
    await fetchKardexMovements(product._id, {
      type: '',
      from: '',
      to: '',
      page: 1,
    });
  };

  useEffect(() => {
    if (!kardexProduct) return;
    void fetchKardexMovements(kardexProduct._id, {
      type: kardexType,
      from: kardexFrom,
      to: kardexTo,
      page: kardexPage,
    });
  }, [kardexProduct, kardexType, kardexFrom, kardexTo, kardexPage, fetchKardexMovements]);

  const handleConfirmAdjust = async (payload: {
    productId: string;
    type: 'RESTOCK' | 'ADJUSTMENT' | 'RETURN';
    quantityDelta: number;
    notes?: string;
  }) => {
    setSavingAdjust(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await InventoryApi.adjustStock(token, payload);
      setSuccessMsg(
        `Stock actualizado: "${res.product.name}" ahora tiene ${res.product.stock} unidades.`,
      );
      setAdjustProduct(null);
      await loadProducts();
      onInventoryUpdated?.();
    } catch (err) {
      setError(getErrorMessage(err, 'No se pudo registrar el ajuste de stock.'));
    } finally {
      setSavingAdjust(false);
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-4 transition-colors">
      <div className="justi-title-strip flex items-center justify-between">
        <span>Control de Inventario, Alertas de Stock Bajo y Kardex</span>
        <span className="text-[11px] font-normal opacity-90 hidden sm:inline">
          Transacciones ACID de Stock
        </span>
      </div>

      <div className="p-2.5 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {error && <div className="justi-alert-error">{error}</div>}
        {successMsg && <div className="justi-alert-success">{successMsg}</div>}

        {/* KPIs de Inventario */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="rounded-lg border border-[#9CC2E5] dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-xs">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Artículos Activos
            </p>
            <p className="text-xl font-black text-[#1B5E91] dark:text-sky-300 font-mono">
              {stats.totalSkus}
            </p>
            <p className="text-[10px] text-slate-500">
              {stats.totalUnits.toLocaleString('es-AR')} unidades totales
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOnlyLowStock((prev) => !prev)}
            className={`text-left rounded-lg border p-3 shadow-xs transition ${
              onlyLowStock
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 ring-2 ring-amber-400/50'
                : 'border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-800 hover:bg-amber-50/60'
            }`}
          >
            <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1">
              <AlertTriangle className="h-3.5 w-3.5" /> Alertas Stock Bajo
            </p>
            <p className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">
              {stats.lowStockCount}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {onlyLowStock ? 'Filtro activo (clic para ver todos)' : 'Clic para filtrar'}
            </p>
          </button>

          <div className="rounded-lg border border-red-300 dark:border-red-900 bg-white dark:bg-slate-800 p-3 shadow-xs">
            <p className="text-[11px] font-bold text-red-700 dark:text-red-400">
              Sin Stock (0 u.)
            </p>
            <p className="text-xl font-black text-red-600 dark:text-red-400 font-mono">
              {stats.outOfStockCount}
            </p>
            <p className="text-[10px] text-slate-500">Requieren reposición inmediata</p>
          </div>

          <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-800 p-3 shadow-xs">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Valuación Estimada
            </p>
            <p className="text-xl font-black text-emerald-700 dark:text-emerald-400 font-mono">
              ${Math.round(stats.totalValuationPesos).toLocaleString('es-AR')}
            </p>
            <p className="text-[10px] text-slate-500">Costo / lista en stock</p>
          </div>
        </div>

        {/* Barra de filtros */}
        <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-800 border border-[#9CC2E5] dark:border-slate-700 rounded p-2.5 text-xs">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por nombre, SKU o código de barras..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="justi-input w-full pl-8 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>

          <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyLowStock}
              onChange={(e) => setOnlyLowStock(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Solo stock bajo / agotado</span>
          </label>

          <button
            type="button"
            onClick={() => void loadProducts()}
            disabled={loading}
            className="px-3 py-1.5 rounded border border-[#1B5E91] text-[#1B5E91] dark:text-sky-300 dark:border-sky-500 font-bold inline-flex items-center gap-1 hover:bg-sky-50 dark:hover:bg-slate-700"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>

        {/* Tabla de Stock y Acciones */}
        <div className="rounded border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#DCEAF7] dark:bg-slate-900 text-[#1B5E91] dark:text-sky-300 text-left">
                <th className="py-2 px-3">SKU</th>
                <th className="py-2 px-3">Producto</th>
                <th className="py-2 px-3 text-right">Stock</th>
                <th className="py-2 px-3 text-right">Mín. Alerta</th>
                <th className="py-2 px-3 text-center">Estado</th>
                <th className="py-2 px-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Cargando existencias...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No se encontraron productos con el filtro seleccionado.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const minAlert = p.minStockAlert ?? 5;
                  const isOut = p.stock === 0;
                  const isLow = !isOut && p.stock <= minAlert;
                  return (
                    <tr
                      key={p._id}
                      className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-800 dark:text-slate-100"
                    >
                      <td className="py-2 px-3 font-mono font-bold text-[11px]">
                        {p.sku}
                      </td>
                      <td className="py-2 px-3 font-semibold">
                        <div className="flex items-center gap-1.5">
                          <Package className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-extrabold">
                        {p.stock}
                      </td>
                      <td className="py-2 px-3 text-right font-mono text-slate-500">
                        {minAlert}
                      </td>
                      <td className="py-2 px-3 text-center">
                        {isOut ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200">
                            AGOTADO
                          </span>
                        ) : isLow ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                            STOCK BAJO
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                            OK
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setAdjustProduct(p)}
                            className="px-2 py-1 rounded bg-[#1B5E91] hover:bg-[#144a73] text-white font-bold text-[11px] inline-flex items-center gap-1"
                          >
                            <PackagePlus className="h-3.5 w-3.5" />
                            <span>Ajustar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleOpenKardex(p)}
                            className="px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-[11px] inline-flex items-center gap-1"
                          >
                            <History className="h-3.5 w-3.5" />
                            <span>Kardex</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <JustiFooter className="mt-8" />
      </div>

      <StockAdjustModal
        product={adjustProduct}
        saving={savingAdjust}
        onClose={() => setAdjustProduct(null)}
        onSubmit={handleConfirmAdjust}
      />

      <ProductKardexModal
        product={kardexProduct}
        movements={kardexMovements}
        loading={loadingKardex}
        typeFilter={kardexType}
        onTypeFilterChange={(v) => {
          setKardexType(v);
          setKardexPage(1);
        }}
        fromDate={kardexFrom}
        onFromDateChange={(v) => {
          setKardexFrom(v);
          setKardexPage(1);
        }}
        toDate={kardexTo}
        onToDateChange={(v) => {
          setKardexTo(v);
          setKardexPage(1);
        }}
        page={kardexPage}
        hasNextPage={kardexMovements.length >= 30}
        onPageChange={setKardexPage}
        onClose={() => setKardexProduct(null)}
      />
    </div>
  );
};
