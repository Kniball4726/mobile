import React, { useState } from 'react';
import { JustiFooter } from '../../components/JustiFooter';
import { CategoriesManagerModal } from './components/CategoriesManagerModal';
import { ProductFilterBar } from './components/ProductFilterBar';
import { ProductFormModal } from './components/ProductFormModal';
import { ProductList } from './components/ProductList';
import { ProductQuickPriceModal } from './components/ProductQuickPriceModal';
import { useProductForm } from './hooks/useProductForm';
import { useProductQuickPrice } from './hooks/useProductQuickPrice';
import { useProductsCatalog } from './hooks/useProductsCatalog';

interface ProductosViewProps {
  token: string;
  onProductUpdated?: () => void;
}

export const ProductosView: React.FC<ProductosViewProps> = ({
  token,
  onProductUpdated,
}) => {
  const catalog = useProductsCatalog(token, onProductUpdated);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const quickPrice = useProductQuickPrice({
    token,
    onSuccessReload: catalog.loadData,
    onProductUpdated,
    setError: catalog.setError,
    setSuccessMsg: catalog.setSuccessMsg,
  });

  const productForm = useProductForm({
    token,
    categories: catalog.categories,
    onSuccessReload: catalog.loadData,
    onProductUpdated,
    setError: catalog.setError,
    setSuccessMsg: catalog.setSuccessMsg,
  });

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-4 transition-colors">
      <div className="justi-title-strip flex items-center justify-between">
        <h1 className="m-0 text-[inherit] font-bold">
          Gestión de Catálogo y Modificación de Precios
        </h1>
        <span className="text-[11px] font-normal opacity-90 hidden sm:inline">
          Acceso exclusivo Administrador / Master
        </span>
      </div>

      <div className="p-2 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {catalog.error && <div className="justi-alert-error">{catalog.error}</div>}
        {catalog.successMsg && (
          <div className="justi-alert-success">{catalog.successMsg}</div>
        )}

        <ProductFilterBar
          search={catalog.search}
          setSearch={catalog.setSearch}
          selectedCategory={catalog.selectedCategory}
          setSelectedCategory={catalog.setSelectedCategory}
          categories={catalog.categories}
          includeInactive={catalog.includeInactive}
          setIncludeInactive={catalog.setIncludeInactive}
          onlyLowStock={catalog.onlyLowStock}
          setOnlyLowStock={catalog.setOnlyLowStock}
          lowStockCount={catalog.lowStockCount}
          loading={catalog.loading}
          onRefresh={catalog.loadData}
          onManageCategories={() => setIsCategoriesOpen(true)}
          onNewProduct={productForm.openNewProductModal}
        />

        <ProductList
          products={catalog.visibleProducts}
          categoriesMap={catalog.categoriesMap}
          loading={catalog.loading}
          onOpenQuickPrice={quickPrice.openQuickPriceModal}
          onOpenEditProduct={productForm.openEditProductModal}
          onToggleActive={catalog.handleToggleActive}
        />

        <JustiFooter className="mt-8" />
      </div>

      <ProductQuickPriceModal
        product={quickPrice.quickPriceProduct}
        priceValue={quickPrice.quickPriceValue}
        setPriceValue={quickPrice.setQuickPriceValue}
        costValue={quickPrice.quickCostValue}
        setCostValue={quickPrice.setQuickCostValue}
        saving={quickPrice.savingPrice}
        onSave={quickPrice.handleSaveQuickPrice}
        onClose={quickPrice.closeQuickPriceModal}
      />

      <ProductFormModal
        isOpen={productForm.fullModalOpen}
        editingProduct={productForm.editingProduct}
        formName={productForm.formName}
        setFormName={productForm.setFormName}
        formSku={productForm.formSku}
        setFormSku={productForm.setFormSku}
        formBarcode={productForm.formBarcode}
        setFormBarcode={productForm.setFormBarcode}
        formCategoryId={productForm.formCategoryId}
        setFormCategoryId={productForm.setFormCategoryId}
        formPrice={productForm.formPrice}
        setFormPrice={productForm.setFormPrice}
        formCost={productForm.formCost}
        setFormCost={productForm.setFormCost}
        formStock={productForm.formStock}
        setFormStock={productForm.setFormStock}
        formMinStock={productForm.formMinStock}
        setFormMinStock={productForm.setFormMinStock}
        formUnit={productForm.formUnit}
        setFormUnit={productForm.setFormUnit}
        categories={catalog.categories}
        saving={productForm.savingFull}
        onSave={productForm.handleSaveFullProduct}
        onClose={productForm.closeFullModal}
      />

      <CategoriesManagerModal
        isOpen={isCategoriesOpen}
        token={token}
        categories={catalog.categories}
        onChanged={async () => {
          await catalog.loadData();
          onProductUpdated?.();
        }}
        onClose={() => setIsCategoriesOpen(false)}
      />
    </div>
  );
};
