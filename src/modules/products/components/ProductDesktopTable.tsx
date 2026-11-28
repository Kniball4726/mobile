import React from 'react';
import { ProductItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';
import {
  getProductDisplayCost,
  getProductDisplayPrice,
  getProductStockStatus,
} from '../utils/product-price';
import { ProductRowActions } from './ProductRowActions';

interface ProductDesktopTableProps {
  products: ProductItem[];
  categoriesMap: Map<string, string>;
  loading: boolean;
  onOpenQuickPrice: (product: ProductItem) => void;
  onOpenEditProduct: (product: ProductItem) => void;
  onToggleActive: (product: ProductItem) => void;
}

export const ProductDesktopTable: React.FC<ProductDesktopTableProps> = ({
  products,
  categoriesMap,
  loading,
  onOpenQuickPrice,
  onOpenEditProduct,
  onToggleActive,
}) => {
  return (
    <div className="hidden md:block border border-[#80AED8] bg-white overflow-x-auto shadow-sm">
      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
            <th className="py-2 px-2.5 text-center w-28">Acciones</th>
            <th className="py-2 px-2">SKU</th>
            <th className="py-2 px-2">Código Barras</th>
            <th className="py-2 px-3">Descripción / Producto</th>
            <th className="py-2 px-2">Categoría</th>
            <th className="py-2 px-3 text-right">Precio Venta ($)</th>
            <th className="py-2 px-2 text-right">Costo ($)</th>
            <th className="py-2 px-2 text-center">Stock</th>
            <th className="py-2 px-2 text-center">Estado</th>
          </tr>
        </thead>
        <tbody>
          {loading && products.length === 0 ? (
            <tr>
              <td colSpan={9} className="py-8 text-center text-slate-500">
                Cargando productos de MongoDB Atlas...
              </td>
            </tr>
          ) : products.length === 0 ? (
            <tr>
              <td colSpan={9} className="py-8 text-center text-slate-500">
                No se encontraron productos coincidentes.
              </td>
            </tr>
          ) : (
            products.map((p, idx) => {
              const displayPrice = getProductDisplayPrice(p);
              const displayCost = getProductDisplayCost(p);
              return (
                <tr
                  key={p._id}
                  className={`border-b border-slate-200 transition-colors ${
                    !p.isActive
                      ? 'bg-slate-100 opacity-60'
                      : idx % 2 === 0
                        ? 'justi-table-row-even'
                        : 'justi-table-row-odd'
                  } hover:bg-[#D3E7F8]`}
                >
                  <td className="py-1.5 px-2 text-center">
                    <ProductRowActions
                      product={p}
                      variant="desktop"
                      onOpenQuickPrice={onOpenQuickPrice}
                      onOpenEditProduct={onOpenEditProduct}
                      onToggleActive={onToggleActive}
                    />
                  </td>
                  <td className="py-1.5 px-2 font-mono font-bold text-slate-800">
                    {p.sku}
                  </td>
                  <td className="py-1.5 px-2 font-mono text-slate-600 text-[11px]">
                    {p.barcode || '-'}
                  </td>
                  <td className="py-1.5 px-3 font-semibold text-slate-900">
                    {p.name}
                  </td>
                  <td className="py-1.5 px-2 text-slate-700">
                    {categoriesMap.get(p.categoryId) || 'General'}
                  </td>
                  <td className="py-1.5 px-3 text-right font-mono font-black text-sm text-emerald-800">
                    ${formatPesos(displayPrice)}
                  </td>
                  <td className="py-1.5 px-2 text-right font-mono text-slate-600">
                    ${formatPesos(displayCost)}
                  </td>
                  <td className="py-1.5 px-2 text-center">
                    {(() => {
                      const { isOut, isLow, isLowOrOut } =
                        getProductStockStatus(p);
                      return (
                        <div className="inline-flex items-center gap-1">
                          <span
                            className={`font-semibold ${
                              isOut
                                ? 'text-red-700'
                                : isLow
                                  ? 'text-amber-700'
                                  : 'text-slate-800'
                            }`}
                          >
                            {p.stock} {p.unit || 'u.'}
                          </span>
                          {isLowOrOut && (
                            <span
                              className={`rounded px-1 py-0.5 text-[9px] font-bold ${
                                isOut
                                  ? 'bg-red-100 text-red-800 border border-red-300'
                                  : 'bg-amber-100 text-amber-800 border border-amber-300'
                              }`}
                            >
                              {isOut ? 'SIN STOCK' : 'BAJO'}
                            </span>
                          )}
                        </div>
                      );
                    })()}
                  </td>
                  <td className="py-1.5 px-2 text-center">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        p.isActive
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-400'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {p.isActive ? 'ACTIVO' : 'INACTIVO'}
                    </span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
