import React, { useCallback, useState } from 'react';
import { CatalogApi } from '../../../services/api.service';
import {
  CategoryItem,
  CreateProductInput,
  ProductItem,
  UpdateProductInput,
} from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';
import {
  getProductCostInputValue,
  getProductPriceInputValue,
  parseOptionalCostToCents,
  parsePriceToCents,
} from '../utils/product-price';

interface UseProductFormOptions {
  token: string;
  categories: CategoryItem[];
  onSuccessReload: () => Promise<void>;
  onProductUpdated?: () => void;
  setError: (msg: string | null) => void;
  setSuccessMsg: (msg: string | null) => void;
}

export function useProductForm({
  token,
  categories,
  onSuccessReload,
  onProductUpdated,
  setError,
  setSuccessMsg,
}: UseProductFormOptions) {
  const [fullModalOpen, setFullModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(
    null,
  );
  const [formName, setFormName] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formBarcode, setFormBarcode] = useState('');
  const [formCategoryId, setFormCategoryId] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formCost, setFormCost] = useState('');
  const [formStock, setFormStock] = useState('0');
  const [formMinStock, setFormMinStock] = useState('5');
  const [formUnit, setFormUnit] = useState<'UNIT' | 'KG' | 'LITER'>('UNIT');
  const [savingFull, setSavingFull] = useState(false);

  const openNewProductModal = useCallback(() => {
    setEditingProduct(null);
    setFormName('');
    setFormSku('');
    setFormBarcode('');
    setFormCategoryId(categories[0]?._id || '');
    setFormPrice('');
    setFormCost('');
    setFormStock('0');
    setFormMinStock('5');
    setFormUnit('UNIT');
    setFullModalOpen(true);
  }, [categories]);

  const openEditProductModal = useCallback((product: ProductItem) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormSku(product.sku);
    setFormBarcode(product.barcode || '');
    setFormCategoryId(product.categoryId);
    setFormPrice(getProductPriceInputValue(product));
    setFormCost(getProductCostInputValue(product));
    setFormStock(String(product.stock || 0));
    setFormMinStock(String(product.minStockAlert || 5));
    setFormUnit(product.unit || 'UNIT');
    setFullModalOpen(true);
  }, []);

  const closeFullModal = useCallback(() => {
    setFullModalOpen(false);
  }, []);

  const handleSaveFullProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formCategoryId) {
      setError('Debe seleccionar una categoría para el producto.');
      return;
    }

    const priceCents = parsePriceToCents(formPrice);
    if (priceCents === null) {
      setError('El precio debe ser un número válido mayor o igual a cero.');
      return;
    }

    const costCents = parseOptionalCostToCents(formCost);
    const stockNum = Math.max(0, parseInt(formStock, 10) || 0);
    const minStockNum = Math.max(0, parseInt(formMinStock, 10) || 5);

    setSavingFull(true);
    setError(null);
    setSuccessMsg(null);

    try {
      if (editingProduct) {
        const updatePayload: UpdateProductInput = {
          name: formName.trim(),
          sku: formSku.trim().toUpperCase(),
          barcode: formBarcode.trim() || null,
          categoryId: formCategoryId,
          priceCents,
          costCents,
          stock: stockNum,
          minStockAlert: minStockNum,
        };
        await CatalogApi.updateProduct(
          token,
          editingProduct._id,
          updatePayload,
        );
        setSuccessMsg(`Producto "${formName}" actualizado exitosamente.`);
      } else {
        const createPayload: CreateProductInput = {
          name: formName.trim(),
          sku: formSku.trim().toUpperCase(),
          barcode: formBarcode.trim() || null,
          categoryId: formCategoryId,
          priceCents,
          costCents,
          initialStock: stockNum,
          minStockAlert: minStockNum,
          unit: formUnit,
        };
        await CatalogApi.createProduct(token, createPayload);
        setSuccessMsg(
          `Producto "${formName}" creado y habilitado en catálogo.`,
        );
      }
      setFullModalOpen(false);
      await onSuccessReload();
      onProductUpdated?.();
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, 'Error al guardar el producto en el catálogo.'),
      );
    } finally {
      setSavingFull(false);
    }
  };

  return {
    fullModalOpen,
    editingProduct,
    formName,
    setFormName,
    formSku,
    setFormSku,
    formBarcode,
    setFormBarcode,
    formCategoryId,
    setFormCategoryId,
    formPrice,
    setFormPrice,
    formCost,
    setFormCost,
    formStock,
    setFormStock,
    formMinStock,
    setFormMinStock,
    formUnit,
    setFormUnit,
    savingFull,
    openNewProductModal,
    openEditProductModal,
    closeFullModal,
    handleSaveFullProduct,
  };
}
