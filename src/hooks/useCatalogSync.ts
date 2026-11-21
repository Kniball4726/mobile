import { useCallback, useState } from 'react';
import { CatalogApi } from '../services/api.service';
import { CategoryItem, ProductItem } from '../types/domain.types';

const CATALOG_CACHE_KEY = 'justi_pos_catalog_cache_v1';

interface CatalogCacheState {
  categories: CategoryItem[];
  products: ProductItem[];
}

function readCachedCatalog(): CatalogCacheState {
  try {
    const cached = localStorage.getItem(CATALOG_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      return {
        categories: Array.isArray(parsed.categories) ? parsed.categories : [],
        products: Array.isArray(parsed.products) ? parsed.products : [],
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

  const syncCatalog = useCallback(async (token: string) => {
    try {
      const delta = await CatalogApi.syncDelta(token);
      setCatalog({
        categories: delta.categories,
        products: delta.products,
      });
      localStorage.setItem(
        CATALOG_CACHE_KEY,
        JSON.stringify({
          categories: delta.categories,
          products: delta.products,
          syncedAt: delta.serverTimestamp,
        }),
      );
    } catch {
      // Si está offline, conserva el catálogo cacheado en localStorage
    }
  }, []);

  return {
    categories: catalog.categories,
    products: catalog.products,
    syncCatalog,
  };
}
