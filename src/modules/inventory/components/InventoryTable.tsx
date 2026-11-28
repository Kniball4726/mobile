import React from 'react';
import { History, Package, PackagePlus } from 'lucide-react';
import { ProductItem } from '../../../types/domain.types';

interface InventoryTableProps {
  products: ProductItem[];
  loading: boolean;
  onAdjust: (product: ProductItem) => void;
  onKardex: (product: ProductItem) => void;
}

export const InventoryTable: React.FC<InventoryTableProps> = ({
  products,
  loading,
  onAdjust,
  onKardex,
}) => {
  return (
    <div className="rounded border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="bg-[#DCEAF7] dark:bg-slate-900 text-[#1B5E91] dark:text-sky-300 text-left">
            <th className="py-2 px-3">SKU</th>
            <th className="py-2 px-3">Producto</th>
            <th className="py-2 px-3 text-right">Stock</th>
            <th className="py-2 px-3 text-right">Mín. Alerta</th>
            <th className="py-2 px-3 text-center">Estado</th>
            <th className="py-2 px-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={6} className="py-8 text-center text-slate-500">
                Cargando existencias...
              </td>
            </tr>
          ) : products.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-8 text-center text-slate-500">
                No se encontraron productos con el filtro seleccionado.
              </td>
            </tr>
          ) : (
            products.map((p) => {
              const minAlert = p.minStockAlert ?? 5;
              const isOut = p.stock === 0;
              const isLow = !isOut && p.stock <= minAlert;
              return (
                <tr
                  key={p._id}
                  className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-800 dark:text-slate-100"
                >
                  <td className="py-2 px-3 font-mono font-bold text-[11px]">
                    {p.sku}
                  </td>
                  <td className="py-2 px-3 font-semibold">
                    <div className="flex items-center gap-1.5">
                      <Package className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>{p.name}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 text-right font-mono font-extrabold">
                    {p.stock}
                  </td>
                  <td className="py-2 px-3 text-right font-mono text-slate-500">
                    {minAlert}
                  </td>
                  <td className="py-2 px-3 text-center">
                    {isOut ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200">
                        AGOTADO
                      </span>
                    ) : isLow ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                        STOCK BAJO
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                        OK
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onAdjust(p)}
                        className="px-2 py-1 rounded bg-[#1B5E91] hover:bg-[#144a73] text-white font-bold text-[11px] inline-flex items-center gap-1"
                      >
                        <PackagePlus className="h-3.5 w-3.5" />
                        <span>Ajustar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void onKardex(p)}
                        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-[11px] inline-flex items-center gap-1"
                      >
                        <History className="h-3.5 w-3.5" />
                        <span>Kardex</span>
                      </button>
                    </div>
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
