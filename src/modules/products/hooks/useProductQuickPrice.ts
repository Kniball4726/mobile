import React, { useCallback, useState } from 'react';
import { CatalogApi } from '../../../services/api.service';
import { ProductItem } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';
import { formatPesos } from '../../../utils/formatters';
import {
  getProductCostInputValue,
  getProductPriceInputValue,
  parseOptionalCostToCents,
  parsePriceToCents,
} from '../utils/product-price';

interface UseProductQuickPriceOptions {
  token: string;
  onSuccessReload: () => Promise<void>;
  onProductUpdated?: () => void;
  setError: (msg: string | null) => void;
  setSuccessMsg: (msg: string | null) => void;
}

export function useProductQuickPrice({
  token,
  onSuccessReload,
  onProductUpdated,
  setError,
  setSuccessMsg,
}: UseProductQuickPriceOptions) {
  const [quickPriceProduct, setQuickPriceProduct] =
    useState<ProductItem | null>(null);
  const [quickPriceValue, setQuickPriceValue] = useState<string>('');
  const [quickCostValue, setQuickCostValue] = useState<string>('');
  const [savingPrice, setSavingPrice] = useState(false);

  const openQuickPriceModal = useCallback((product: ProductItem) => {
    setQuickPriceProduct(product);
    setQuickPriceValue(getProductPriceInputValue(product));
    setQuickCostValue(getProductCostInputValue(product));
  }, []);

  const closeQuickPriceModal = useCallback(() => {
    setQuickPriceProduct(null);
  }, []);

  const handleSaveQuickPrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPriceProduct) return;

    const priceCents = parsePriceToCents(quickPriceValue);
    if (priceCents === null) {
      setError('Por favor ingrese un precio válido.');
      return;
    }

    const parsedPrice = parseFloat(quickPriceValue);
    const costCents = parseOptionalCostToCents(quickCostValue);

    setSavingPrice(true);
    setError(null);
    setSuccessMsg(null);

    try {
      await CatalogApi.updateProduct(token, quickPriceProduct._id, {
        priceCents,
        costCents,
      });

      setSuccessMsg(
        `Precio de "${quickPriceProduct.name}" actualizado a $${formatPesos(parsedPrice)} correctamente.`,
      );
      setQuickPriceProduct(null);
      await onSuccessReload();
      onProductUpdated?.();
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, 'Error al actualizar el precio del producto.'),
      );
    } finally {
      setSavingPrice(false);
    }
  };

  return {
    quickPriceProduct,
    quickPriceValue,
    setQuickPriceValue,
    quickCostValue,
    setQuickCostValue,
    savingPrice,
    openQuickPriceModal,
    closeQuickPriceModal,
    handleSaveQuickPrice,
  };
}
