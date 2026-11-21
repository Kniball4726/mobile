import React from 'react';
import { Camera } from 'lucide-react';
import { CartItem, ProductItem } from '../../../types/domain.types';
import { PosCartTotals } from '../utils/pos-calculations';
import { PosCartDesktopTable } from './PosCartDesktopTable';
import { PosCartMobileList } from './PosCartMobileList';
import { PosGeneralDiscountBar } from './PosGeneralDiscountBar';
import { PosProductSearchBar } from './PosProductSearchBar';
import { PosTotalsStrip } from './PosTotalsStrip';

interface PosCartTableProps {
  cart: CartItem[];
  codeSearch: string;
  setCodeSearch: (val: string) => void;
  productSuggestions: ProductItem[];
  categoryNameMap: Map<string, string>;
  generalDiscountPercent: number;
  generalDiscountInput: string;
  totals: PosCartTotals;
  onOpenScanner: () => void;
  onAddProduct: (prod: ProductItem) => void;
  onBarcodeOrSkuLookup: (code: string) => void;
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onUpdatePrice: (productId: string, newPrice: number) => void;
  onUpdateItemDiscountRaw: (productId: string, raw: string) => void;
  onUpdateItemDiscount: (productId: string, discount: number) => void;
  onFinalizeItemDiscount: (productId: string) => void;
  onApplyGeneralDiscount: (pct: number) => void;
  onGeneralDiscountInputChange: (val: string) => void;
}

export const PosCartTable: React.FC<PosCartTableProps> = ({
  cart,
  codeSearch,
  setCodeSearch,
  productSuggestions,
  categoryNameMap,
  generalDiscountPercent,
  generalDiscountInput,
  totals,
  onOpenScanner,
  onAddProduct,
  onBarcodeOrSkuLookup,
  onUpdateQuantity,
  onUpdatePrice,
  onUpdateItemDiscountRaw,
  onUpdateItemDiscount,
  onFinalizeItemDiscount,
  onApplyGeneralDiscount,
  onGeneralDiscountInputChange,
}) => {
  return (
    <div className="border border-[#80AED8] dark:border-slate-700 bg-[#E8ECF8] dark:bg-slate-900 rounded-sm overflow-hidden">
      <div className="justi-section-header dark:bg-slate-800 flex items-center justify-between gap-2">
        <span>Artículos Vendidos</span>
        <button
          type="button"
          onClick={onOpenScanner}
          className="inline-flex items-center gap-1 rounded bg-white dark:bg-slate-800 border dark:border-slate-600 px-2.5 py-1 text-[11px] font-bold text-[#1B5E91] dark:text-sky-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700"
        >
          <Camera className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
          <span>Escanear con Cámara</span>
        </button>
      </div>

      <PosProductSearchBar
        codeSearch={codeSearch}
        setCodeSearch={setCodeSearch}
        productSuggestions={productSuggestions}
        onOpenScanner={onOpenScanner}
        onAddProduct={onAddProduct}
        onBarcodeOrSkuLookup={onBarcodeOrSkuLookup}
      />

      <PosCartMobileList
        cart={cart}
        generalDiscountPercent={generalDiscountPercent}
        onUpdateQuantity={onUpdateQuantity}
        onUpdatePrice={onUpdatePrice}
        onUpdateItemDiscountRaw={onUpdateItemDiscountRaw}
        onUpdateItemDiscount={onUpdateItemDiscount}
        onFinalizeItemDiscount={onFinalizeItemDiscount}
      />

      <PosCartDesktopTable
        cart={cart}
        categoryNameMap={categoryNameMap}
        generalDiscountPercent={generalDiscountPercent}
        onUpdateQuantity={onUpdateQuantity}
        onUpdatePrice={onUpdatePrice}
        onUpdateItemDiscountRaw={onUpdateItemDiscountRaw}
        onUpdateItemDiscount={onUpdateItemDiscount}
        onFinalizeItemDiscount={onFinalizeItemDiscount}
      />

      <PosGeneralDiscountBar
        generalDiscountPercent={generalDiscountPercent}
        generalDiscountInput={generalDiscountInput}
        onApplyGeneralDiscount={onApplyGeneralDiscount}
        onGeneralDiscountInputChange={onGeneralDiscountInputChange}
      />

      <PosTotalsStrip totals={totals} />
    </div>
  );
};
