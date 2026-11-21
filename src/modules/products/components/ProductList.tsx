import React from 'react';
import { ProductItem } from '../../../types/domain.types';
import { ProductDesktopTable } from './ProductDesktopTable';
import { ProductMobileCards } from './ProductMobileCards';

interface ProductListProps {
  products: ProductItem[];
  categoriesMap: Map<string, string>;
  loading: boolean;
  onOpenQuickPrice: (product: ProductItem) => void;
  onOpenEditProduct: (product: ProductItem) => void;
  onToggleActive: (product: ProductItem) => void;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  categoriesMap,
  loading,
  onOpenQuickPrice,
  onOpenEditProduct,
  onToggleActive,
}) => {
  return (
    <>
      {/* Encabezado Azul de Resultados */}
      <div className="bg-[#4E8EC2] px-3 py-1.5 text-white flex items-center justify-between text-xs rounded-t-sm">
        <span>
          {products.length} producto{products.length === 1 ? '' : 's'}{' '}
          encontrado{products.length === 1 ? '' : 's'}
        </span>
        <span className="text-[11px] text-white/90">
          Haga clic en <strong>"Modificar Precio"</strong> para actualizar el
          valor de venta instantáneamente
        </span>
      </div>

      <ProductMobileCards
        products={products}
        categoriesMap={categoriesMap}
        loading={loading}
        onOpenQuickPrice={onOpenQuickPrice}
        onOpenEditProduct={onOpenEditProduct}
        onToggleActive={onToggleActive}
      />

      <ProductDesktopTable
        products={products}
        categoriesMap={categoriesMap}
        loading={loading}
        onOpenQuickPrice={onOpenQuickPrice}
        onOpenEditProduct={onOpenEditProduct}
        onToggleActive={onToggleActive}
      />
    </>
  );
};
