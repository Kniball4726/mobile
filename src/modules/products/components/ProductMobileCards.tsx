import React from 'react';
import { ProductItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';
import {
  getProductDisplayPrice,
  getProductStockStatus,
} from '../utils/product-price';
import { ProductRowActions } from './ProductRowActions';

interface ProductMobileCardsProps {
  products: ProductItem[];
  categoriesMap: Map<string, string>;
  loading: boolean;
  onOpenQuickPrice: (product: ProductItem) => void;
  onOpenEditProduct: (product: ProductItem) => void;
  onToggleActive: (product: ProductItem) => void;
}

export const ProductMobileCards: React.FC<ProductMobileCardsProps> = ({
  products,
  categoriesMap,
  loading,
  onOpenQuickPrice,
  onOpenEditProduct,
  onToggleActive,
}) => {
  return (
    <div className="md:hidden space-y-2">
      {loading && products.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-600 bg-white border border-[#9CC2E5] rounded">
          Cargando catálogo de productos...
        </div>
      ) : products.length === 0 ? (
        <div className="p-6 text-center text-xs text-slate-600 bg-white border border-[#9CC2E5] rounded">
          No se encontraron productos con ese criterio.
        </div>
      ) : (
        products.map((p, idx) => {
          const displayPrice = getProductDisplayPrice(p);
          return (
            <div
              key={p._id}
              className={`rounded border border-[#80AED8] p-3 text-xs shadow-sm ${
                !p.isActive
                  ? 'bg-slate-100 opacity-60'
                  : idx % 2 === 0
                    ? 'bg-[#E5E5F7]'
                    : 'bg-[#F4F4FB]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="font-mono text-[10px] font-bold text-slate-600 bg-white px-1.5 py-0.5 border border-slate-300 rounded">
                      SKU: {p.sku}
                    </span>
                    <span className="text-[10px] text-[#1B5E91] font-semibold">
                      {categoriesMap.get(p.categoryId) || 'General'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {p.name}
                  </h3>
                  {p.barcode && (
                    <p className="text-[10px] text-slate-500 font-mono">
                      EAN: {p.barcode}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <span className="block text-base font-black text-emerald-800">
                    ${formatPesos(displayPrice)}
                  </span>
                  <span
                    className={`inline-block rounded px-1.5 py-0.5 text-[9px] font-bold ${
                      p.isActive
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {p.isActive ? 'ACTIVO' : 'INACTIVO'}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-300/80 flex items-center justify-between gap-1">
                {(() => {
                  const { isOut, isLowOrOut } = getProductStockStatus(p);
                  return (
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
                      <span>
                        Stock: <strong>{p.stock}</strong> u.
                      </span>
                      {isLowOrOut && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isOut
                              ? 'bg-red-100 text-red-800 border border-red-300'
                              : 'bg-amber-100 text-amber-800 border border-amber-300'
                          }`}
                        >
                          {isOut ? 'SIN STOCK' : 'BAJO'}
                        </span>
                      )}
                    </span>
                  );
                })()}

                <ProductRowActions
                  product={p}
                  variant="mobile"
                  onOpenQuickPrice={onOpenQuickPrice}
                  onOpenEditProduct={onOpenEditProduct}
                  onToggleActive={onToggleActive}
                />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
