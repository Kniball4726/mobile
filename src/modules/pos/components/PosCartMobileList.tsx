import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';
import { calculateCartLine } from '../utils/pos-calculations';
import { PosDiscountControl } from './PosDiscountControl';

interface PosCartMobileListProps {
  cart: CartItem[];
  generalDiscountPercent: number;
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onUpdatePrice: (productId: string, newPrice: number) => void;
  onUpdateItemDiscountRaw: (productId: string, raw: string) => void;
  onUpdateItemDiscount: (productId: string, discount: number) => void;
  onFinalizeItemDiscount: (productId: string) => void;
}

export const PosCartMobileList: React.FC<PosCartMobileListProps> = ({
  cart,
  generalDiscountPercent,
  onUpdateQuantity,
  onUpdatePrice,
  onUpdateItemDiscountRaw,
  onUpdateItemDiscount,
  onFinalizeItemDiscount,
}) => {
  return (
    <div className="lg:hidden p-2 space-y-2">
      {cart.length === 0 ? (
        <div className="rounded bg-white/80 p-4 text-center text-xs text-slate-500">
          Toque &quot;Usar Cámara&quot; o escriba el nombre/código del artículo
          para agregarlo.
        </div>
      ) : (
        cart.map((item) => {
          const { unitPrice, descPercent, priceWithDesc, lineTotal } =
            calculateCartLine(item, generalDiscountPercent);
          return (
            <div
              key={item.product._id}
              className="rounded border border-[#9CC2E5] bg-white p-2.5 text-xs shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] font-bold text-[#1B5E91]">
                    Cód: {item.product.sku}{' '}
                    {item.product.barcode ? `• EAN: ${item.product.barcode}` : ''}
                  </span>
                  <p className="font-bold text-sm text-slate-900 leading-snug">
                    {item.product.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.product._id, 0)}
                  aria-label={`Eliminar ${item.product.name} del carrito`}
                  className="shrink-0 rounded border border-red-300 bg-red-50 p-1.5 text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-600 mr-1">
                    Cant:
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateQuantity(item.product._id, item.quantity - 1)
                    }
                    aria-label={`Disminuir cantidad de ${item.product.name}`}
                    className="justi-btn-primary h-8 w-8 p-0"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateQuantity(item.product._id, item.quantity + 1)
                    }
                    aria-label={`Aumentar cantidad de ${item.product.name}`}
                    className="justi-btn-primary h-8 w-8 p-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-700">
                    Precio c/imp: $
                  </span>
                  <input
                    name={`unit-price-${item.product._id}-mobile`}
                    type="number"
                    step="0.01"
                    min="0"
                    autoComplete="off"
                    aria-label={`Precio unitario de ${item.product.name}`}
                    value={unitPrice}
                    onChange={(e) => {
                      const val =
                        e.target.value === '' ? 0 : parseFloat(e.target.value);
                      onUpdatePrice(item.product._id, isNaN(val) ? 0 : val);
                    }}
                    className="justi-input w-24 text-right font-mono font-bold py-1 px-1.5 text-xs text-slate-900 focus:bg-amber-50"
                  />
                </div>
              </div>

              <PosDiscountControl
                productId={item.product._id}
                descPercent={descPercent}
                discountInput={item.discountInput}
                variant="mobile"
                onUpdateItemDiscountRaw={onUpdateItemDiscountRaw}
                onUpdateItemDiscount={onUpdateItemDiscount}
                onFinalizeItemDiscount={onFinalizeItemDiscount}
              />

              <div className="mt-1 flex items-center justify-between text-xs border-t border-slate-100 pt-1.5">
                <div className="text-[11px] text-slate-500 font-mono">
                  Neto: ${formatPesos(priceWithDesc)} c/u
                </div>
                <div className="text-sm font-extrabold text-[#1B5E91]">
                  Subtotal: ${formatPesos(lineTotal)}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
