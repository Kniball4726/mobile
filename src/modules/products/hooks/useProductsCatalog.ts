import { useCallback, useEffect, useMemo, useState } from 'react';
import { CatalogApi } from '../../../services/api.service';
import { CategoryItem, ProductItem } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';
import { getProductStockStatus } from '../utils/product-price';

export function useProductsCatalog(
  token: string,
  onProductUpdated?: () => void,
) {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [includeInactive, setIncludeInactive] = useState(false);
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [cats, prods] = await Promise.all([
        CatalogApi.listCategories(token),
        CatalogApi.listProducts(token, {
          categoryId: selectedCategory === 'ALL' ? undefined : selectedCategory,
          search: search.trim() || undefined,
          includeInactive,
        }),
      ]);
      setCategories(cats);
      setProducts(prods);
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, 'Error al consultar productos del catálogo.'),
      );
    } finally {
      setLoading(false);
    }
  }, [token, selectedCategory, search, includeInactive]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const categoriesMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c._id, c.name));
    return map;
  }, [categories]);

  const handleToggleActive = useCallback(
    async (product: ProductItem) => {
      const nextState = !product.isActive;
      const confirmText = nextState
        ? `¿Desea reactivar el producto "${product.name}"?`
        : `¿Desea desactivar el producto "${product.name}"? No aparecerá en las ventas de POS.`;

      if (!window.confirm(confirmText)) return;

      setError(null);
      setSuccessMsg(null);
      try {
        await CatalogApi.updateProduct(token, product._id, {
          isActive: nextState,
        });
        setSuccessMsg(
          `Producto "${product.name}" ${
            nextState ? 'reactivado' : 'desactivado'
          } correctamente.`,
        );
        await loadData();
        onProductUpdated?.();
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'Error al cambiar el estado del producto.'),
        );
      }
    },
    [token, loadData, onProductUpdated],
  );

  const lowStockCount = useMemo(
    () =>
      products.filter((p) => p.isActive && getProductStockStatus(p).isLowOrOut)
        .length,
    [products],
  );

  const visibleProducts = useMemo(
    () =>
      onlyLowStock
        ? products.filter((p) => getProductStockStatus(p).isLowOrOut)
        : products,
    [products, onlyLowStock],
  );

  return {
    products,
    visibleProducts,
    lowStockCount,
    categories,
    categoriesMap,
    loading,
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    includeInactive,
    setIncludeInactive,
    onlyLowStock,
    setOnlyLowStock,
    error,
    setError,
    successMsg,
    setSuccessMsg,
    loadData,
    handleToggleActive,
  };
}
