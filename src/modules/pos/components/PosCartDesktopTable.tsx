import React from 'react';
import { Trash2 } from 'lucide-react';
import { useBranding } from '../../../context/BrandingContext';
import { CartItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';
import { calculateCartLine } from '../utils/pos-calculations';
import { PosDiscountControl } from './PosDiscountControl';

interface PosCartDesktopTableProps {
  cart: CartItem[];
  categoryNameMap: Map<string, string>;
  generalDiscountPercent: number;
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onUpdatePrice: (productId: string, newPrice: number) => void;
  onUpdateItemDiscountRaw: (productId: string, raw: string) => void;
  onUpdateItemDiscount: (productId: string, discount: number) => void;
  onFinalizeItemDiscount: (productId: string) => void;
}

export const PosCartDesktopTable: React.FC<PosCartDesktopTableProps> = ({
  cart,
  categoryNameMap,
  generalDiscountPercent,
  onUpdateQuantity,
  onUpdatePrice,
  onUpdateItemDiscountRaw,
  onUpdateItemDiscount,
  onFinalizeItemDiscount,
}) => {
  const { branding } = useBranding();

  return (
    <div className="hidden lg:block overflow-x-auto">
      <table className="w-full border-collapse text-[11px]">
        <thead>
          <tr className="bg-[#DCEAF7] dark:bg-slate-900 text-[#1B5E91] dark:text-sky-300 border-b border-[#9CC2E5] dark:border-slate-700">
            <th className="py-2 px-2 text-left">Código</th>
            <th className="py-2 px-2 text-left">Rubro -&gt; Subrubro</th>
            <th className="py-2 px-2 text-left">Marca</th>
            <th className="py-2 px-3 text-left min-w-[280px] w-1/3 text-xs font-bold">
              Artículo / Producto
            </th>
            <th className="py-2 px-2 text-center">Cantidad</th>
            <th className="py-2 px-2 text-right min-w-[130px]">
              Precio (Con Impuestos)
            </th>
            <th className="py-2 px-2 text-right min-w-[140px]">Desc/Rec (%)</th>
            <th className="py-2 px-2 text-right">Precio Con Desc/Rec</th>
            <th className="py-2 px-2 text-right">Subtotal (Sin Impuestos)</th>
            <th className="py-2 px-2 text-center">IVA (%)</th>
            <th className="py-2 px-2 text-center">Imp. Int. (%)</th>
            <th className="py-2 px-2 text-right">Subtotal (Con Impuestos)</th>
            <th className="py-2 px-2 text-center w-10"></th>
          </tr>
        </thead>
        <tbody>
          {cart.length === 0 ? (
            <tr className="bg-[#E5E5F7] dark:bg-slate-800/60">
              <td
                colSpan={13}
                className="py-3 px-3 text-center text-slate-500 dark:text-slate-400"
              >
                Sin artículos cargados. Use el lector de código de barras o el
                buscador superior.
              </td>
            </tr>
          ) : (
            cart.map((item) => {
              const { unitPrice, descPercent, priceWithDesc, lineTotal, subSinImp } =
                calculateCartLine(item, generalDiscountPercent);
              const rubroName =
                categoryNameMap.get(item.product.categoryId) || 'Suplementos';

              return (
                <tr
                  key={item.product._id}
                  className="border-b border-slate-300 dark:border-slate-700 bg-[#E5E5F7] dark:bg-slate-800/90 text-slate-900 dark:text-slate-100"
                >
                  <td className="p-1.5 font-mono font-bold text-slate-800 dark:text-slate-100">
                    {item.product.sku}
                  </td>
                  <td className="p-1.5">
                    <span className="block rounded bg-slate-200 dark:bg-slate-700 px-2 py-0.5 text-slate-700 dark:text-slate-200">
                      {rubroName}
                    </span>
                  </td>
                  <td className="p-1.5">
                    <span className="block rounded bg-slate-200 dark:bg-slate-700 px-2 py-0.5 text-slate-700 dark:text-slate-200">
                      {branding.companyName || 'Marca Propia'}
                    </span>
                  </td>
                  <td className="p-2 font-bold text-slate-900 dark:text-slate-100 text-xs">
                    {item.product.name}
                  </td>
                  <td className="p-1.5 text-center">
                    <input
                      name={`quantity-${item.product._id}`}
                      type="number"
                      min={1}
                      autoComplete="off"
                      aria-label={`Cantidad de ${item.product.name}`}
                      value={item.quantity}
                      onChange={(e) =>
                        onUpdateQuantity(
                          item.product._id,
                          Number(e.target.value) || 1,
                        )
                      }
                      className="justi-input w-16 text-right font-bold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
                    />
                  </td>
                  <td className="p-1.5 text-right font-mono bg-white/80 dark:bg-slate-900/80">
                    <div className="flex items-center justify-end gap-1">
                      <span className="text-slate-500 dark:text-slate-400 font-bold">
                        $
                      </span>
                      <input
                        name={`unit-price-${item.product._id}`}
                        type="number"
                        step="0.01"
                        min="0"
                        autoComplete="off"
                        aria-label={`Precio unitario de ${item.product.name}`}
                        value={unitPrice}
                        onChange={(e) => {
                          const val =
                            e.target.value === ''
                              ? 0
                              : parseFloat(e.target.value);
                          onUpdatePrice(item.product._id, isNaN(val) ? 0 : val);
                        }}
                        className="justi-input w-28 text-right font-mono font-bold py-1 px-1.5 text-xs text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 dark:border-slate-700 focus:bg-amber-50 dark:focus:bg-slate-800"
                        title="Precio unitario con impuestos modificable por el vendedor"
                      />
                    </div>
                  </td>
                  <td className="p-1.5 text-right font-mono bg-white/80 dark:bg-slate-900/80">
                    <PosDiscountControl
                      productId={item.product._id}
                      descPercent={descPercent}
                      discountInput={item.discountInput}
                      variant="desktop"
                      onUpdateItemDiscountRaw={onUpdateItemDiscountRaw}
                      onUpdateItemDiscount={onUpdateItemDiscount}
                      onFinalizeItemDiscount={onFinalizeItemDiscount}
                    />
                  </td>
                  <td className="p-1.5 text-right font-mono font-semibold text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-700/80">
                    {formatPesos(priceWithDesc)}
                  </td>
                  <td className="p-1.5 text-right font-mono text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-700/80">
                    {formatPesos(subSinImp)}
                  </td>
                  <td className="p-1.5 text-center font-mono text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-700/80">
                    21.00
                  </td>
                  <td className="p-1.5 text-center font-mono text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-700/80">
                    0.00
                  </td>
                  <td className="p-1.5 text-right font-mono font-bold text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-700/80">
                    {formatPesos(lineTotal)}
                  </td>
                  <td className="p-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.product._id, 0)}
                      aria-label={`Eliminar ${item.product.name} del carrito`}
                      className="rounded border border-[#80AED8] dark:border-slate-600 bg-[#DCEAF7] dark:bg-slate-700 p-1 text-[#1B5E91] dark:text-sky-300 hover:bg-red-100 dark:hover:bg-red-900/40 hover:text-red-700 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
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
