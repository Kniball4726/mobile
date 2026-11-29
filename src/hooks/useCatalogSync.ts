import { useCallback, useEffect, useRef, useState } from 'react';
import { CatalogApi } from '../services/api.service';
import { idbGet, idbSet } from '../services/offline/indexed-db.store';
import { CategoryItem, ProductItem } from '../types/domain.types';
import { mergeById } from '../utils/catalog-merge';

export { mergeById };

const CATALOG_CACHE_KEY = 'justi_pos_catalog_cache_v1';

interface CatalogCacheState {
  categories: CategoryItem[];
  products: ProductItem[];
  syncedAt?: string;
}

function readCachedCatalog(): CatalogCacheState {
  try {
    const cached = localStorage.getItem(CATALOG_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      return {
        categories: Array.isArray(parsed.categories) ? parsed.categories : [],
        products: Array.isArray(parsed.products) ? parsed.products : [],
        syncedAt: typeof parsed.syncedAt === 'string' ? parsed.syncedAt : undefined,
      };
    }
  } catch {
    // ignore storage/parse errors
  }
  return { categories: [], products: [] };
}

export function useCatalogSync() {
  const [catalog, setCatalog] = useState<CatalogCacheState>(() =>
    readCachedCatalog(),
  );
  const catalogRef = useRef<CatalogCacheState>(catalog);
  catalogRef.current = catalog;

  // Hidrata desde IndexedDB si localStorage quedó vacío o excedió cuota en catálogos extensos
  useEffect(() => {
    if (catalog.products.length > 0) return;
    void idbGet<CatalogCacheState>(CATALOG_CACHE_KEY).then((stored) => {
      if (stored && Array.isArray(stored.products) && stored.products.length > 0) {
        setCatalog({
          categories: Array.isArray(stored.categories) ? stored.categories : [],
          products: stored.products,
          syncedAt: stored.syncedAt,
        });
      }
    });
  }, [catalog.products.length]);

  const syncCatalog = useCallback(async (token: string, forceFull = false) => {
    try {
      const cur = catalogRef.current;
      const useDelta =
        !forceFull &&
        Boolean(cur.syncedAt) &&
        cur.products.length > 0 &&
        cur.categories.length > 0;

      const delta = await CatalogApi.syncDelta(
        token,
        useDelta ? cur.syncedAt : undefined,
      );

      const nextCategories = useDelta
        ? mergeById(cur.categories, delta.categories, true)
        : delta.categories.filter((c) => c.isActive !== false);

      const nextProducts = useDelta
        ? mergeById(cur.products, delta.products, true)
        : delta.products.filter((p) => p.isActive !== false);

      const next: CatalogCacheState = {
        categories: nextCategories,
        products: nextProducts,
        syncedAt: delta.serverTimestamp,
      };
      setCatalog(next);
      void idbSet(CATALOG_CACHE_KEY, next);
      try {
        localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(next));
      } catch {
        // IndexedDB respalda el catálogo completo incluso si localStorage supera los 5 MB
      }
    } catch {
      // Si está offline, conserva el catálogo cacheado
    }
  }, []);

  return {
    categories: catalog.categories,
    products: catalog.products,
    syncedAt: catalog.syncedAt,
    syncCatalog,
  };
}
