import { useCallback, useMemo, useState } from 'react';
import { CatalogApi } from '../../../services/api.service';
import { CartItem, CategoryItem, ProductItem } from '../../../types/domain.types';
import {
  calculateCartTotals,
  formatDiscountInput,
  parseDiscountInput,
} from '../utils/pos-calculations';

interface UsePosCartParams {
  token: string;
  products: ProductItem[];
  categories: CategoryItem[];
  onError: (msg: string | null) => void;
}

export function usePosCart({ token, products, categories, onError }: UsePosCartParams) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [codeSearch, setCodeSearch] = useState('');
  const [generalDiscountPercent, setGeneralDiscountPercent] = useState<number>(0);
  const [generalDiscountInput, setGeneralDiscountInput] = useState<string>('');

  const categoryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c._id, c.name));
    return map;
  }, [categories]);

  const productSuggestions = useMemo(() => {
    const q = codeSearch.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          (p.barcode && p.barcode.includes(q)),
      )
      .slice(0, 8);
  }, [codeSearch, products]);

  const totals = useMemo(
    () => calculateCartTotals(cart, generalDiscountPercent),
    [cart, generalDiscountPercent],
  );

  const addProductToCart = useCallback(
    (product: ProductItem) => {
      const tracksStock = product.trackInventory !== false;
      if (tracksStock && product.stock <= 0) {
        onError(
          `Sin stock disponible para "${product.name}" (Stock actual: 0).`,
        );
        return;
      }

      onError(null);
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.product._id === product._id);
        if (idx >= 0) {
          const nextQty = prev[idx].quantity + 1;
          if (tracksStock && nextQty > product.stock) {
            onError(
              `Stock máximo alcanzado para "${product.name}" (${product.stock} disponibles).`,
            );
            return prev;
          }
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: nextQty };
          return updated;
        }
        return [
          ...prev,
          {
            product,
            quantity: 1,
            customPrice: product.price,
            discountPercent: generalDiscountPercent,
          },
        ];
      });
      setCodeSearch('');
    },
    [generalDiscountPercent, onError],
  );

  const handleBarcodeOrSkuLookup = useCallback(
    async (rawCode: string) => {
      const clean = rawCode.trim();
      if (!clean) return;
      onError(null);

      const localMatch = products.find(
        (p) =>
          p.barcode === clean ||
          p.sku.toLowerCase() === clean.toLowerCase() ||
          String(p.externalId) === clean,
      );
      if (localMatch) {
        addProductToCart(localMatch);
        return;
      }

      try {
        const remoteProduct = await CatalogApi.findByBarcode(token, clean);
        addProductToCart(remoteProduct);
      } catch {
        onError(`No se encontró ningún suplemento con Código / EAN-13 "${clean}".`);
      }
    },
    [products, token, addProductToCart, onError],
  );

  const updateQuantity = useCallback(
    (productId: string, newQty: number) => {
      if (newQty <= 0) {
        setCart((prev) => prev.filter((i) => i.product._id !== productId));
        return;
      }
      setCart((prev) =>
        prev.map((i) => {
          if (i.product._id !== productId) return i;
          if (i.product.trackInventory !== false && newQty > i.product.stock) {
            onError(
              `Stock insuficiente para "${i.product.name}". Disponible: ${i.product.stock}.`,
            );
            return { ...i, quantity: Math.max(1, i.product.stock) };
          }
          onError(null);
          return { ...i, quantity: newQty };
        }),
      );
    },
    [onError],
  );

  const updatePrice = useCallback((productId: string, newPrice: number) => {
    const validPrice = isNaN(newPrice) || newPrice < 0 ? 0 : Number(newPrice.toFixed(2));
    setCart((prev) =>
      prev.map((i) => (i.product._id === productId ? { ...i, customPrice: validPrice } : i)),
    );
  }, []);

  const updateItemDiscount = useCallback((productId: string, discount: number) => {
    const valid = Math.min(100, Math.max(-100, discount));
    setCart((prev) =>
      prev.map((i) =>
        i.product._id === productId
          ? { ...i, discountPercent: valid, discountInput: undefined }
          : i,
      ),
    );
  }, []);

  const updateItemDiscountRaw = useCallback((productId: string, raw: string) => {
    const parsed = parseDiscountInput(raw);
    setCart((prev) =>
      prev.map((i) =>
        i.product._id === productId
          ? { ...i, discountPercent: parsed, discountInput: raw }
          : i,
      ),
    );
  }, []);

  const finalizeItemDiscount = useCallback(
    (productId: string) => {
      setCart((prev) =>
        prev.map((i) => {
          if (i.product._id !== productId) return i;
          const parsed =
            i.discountInput !== undefined
              ? parseDiscountInput(i.discountInput)
              : i.discountPercent ?? generalDiscountPercent;
          return { ...i, discountPercent: parsed, discountInput: undefined };
        }),
      );
    },
    [generalDiscountPercent],
  );

  const applyGeneralDiscount = useCallback((pct: number) => {
    const valid = Math.min(100, Math.max(-100, pct));
    setGeneralDiscountPercent(valid);
    setGeneralDiscountInput(formatDiscountInput(valid));
    setCart((prev) =>
      prev.map((item) => ({ ...item, discountPercent: valid, discountInput: undefined })),
    );
  }, []);

  const handleGeneralDiscountInputChange = useCallback((val: string) => {
    setGeneralDiscountInput(val);
    const parsed = parseDiscountInput(val);
    setGeneralDiscountPercent(parsed);
    setCart((prev) =>
      prev.map((item) => ({ ...item, discountPercent: parsed, discountInput: undefined })),
    );
  }, []);

  const applyCrmDiscountToCart = useCallback((crmPct: number) => {
    setGeneralDiscountPercent(crmPct);
    setGeneralDiscountInput(`-${crmPct}`);
    setCart((prev) =>
      prev.map((item) => ({
        ...item,
        discountPercent: item.discountPercent !== undefined ? item.discountPercent : crmPct,
      })),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  return {
    cart,
    codeSearch,
    setCodeSearch,
    productSuggestions,
    categoryNameMap,
    generalDiscountPercent,
    generalDiscountInput,
    totals,
    addProductToCart,
    handleBarcodeOrSkuLookup,
    updateQuantity,
    updatePrice,
    updateItemDiscount,
    updateItemDiscountRaw,
    finalizeItemDiscount,
    applyGeneralDiscount,
    handleGeneralDiscountInputChange,
    applyCrmDiscountToCart,
    clearCart,
  };
}
