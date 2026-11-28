import { useCallback, useEffect, useMemo, useState } from 'react';
import { CatalogApi, InventoryApi } from '../../../services/api.service';
import {
  InventoryMovementRecord,
  InventoryMovementType,
} from '../../../services/api/inventory.api';
import { ProductItem } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';
import { centsToPesos } from '../../../utils/formatters';

export interface InventoryStats {
  totalSkus: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalUnits: number;
  totalValuationPesos: number;
}

export function useInventoryState(
  token: string,
  onInventoryUpdated?: () => void,
) {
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

  const stats = useMemo<InventoryStats>(() => {
    let lowStockCount = 0;
    let outOfStockCount = 0;
    let totalUnits = 0;
    let totalValuationPesos = 0;

    for (const p of products) {
      if (p.trackInventory === false) continue;
      const minAlert = p.minStockAlert ?? 5;
      totalUnits += p.stock;
      totalValuationPesos +=
        p.stock * centsToPesos(p.costCents ?? p.priceCents);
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
        setError(
          getErrorMessage(err, 'Error consultando el Kardex del producto.'),
        );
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
  }, [
    kardexProduct,
    kardexType,
    kardexFrom,
    kardexTo,
    kardexPage,
    fetchKardexMovements,
  ]);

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

  return {
    products,
    loading,
    search,
    setSearch,
    onlyLowStock,
    setOnlyLowStock,
    error,
    setError,
    successMsg,
    setSuccessMsg,
    stats,
    filteredProducts,
    loadProducts,
    adjustProduct,
    setAdjustProduct,
    savingAdjust,
    handleConfirmAdjust,
    kardexProduct,
    setKardexProduct,
    kardexMovements,
    kardexType,
    setKardexType,
    kardexFrom,
    setKardexFrom,
    kardexTo,
    setKardexTo,
    kardexPage,
    setKardexPage,
    loadingKardex,
    handleOpenKardex,
  };
}
