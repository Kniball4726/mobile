import React from 'react';
import { Barcode, Camera } from 'lucide-react';
import { ProductItem } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';

interface PosProductSearchBarProps {
  codeSearch: string;
  setCodeSearch: (val: string) => void;
  productSuggestions: ProductItem[];
  onOpenScanner: () => void;
  onAddProduct: (prod: ProductItem) => void;
  onBarcodeOrSkuLookup: (code: string) => void;
}

export const PosProductSearchBar: React.FC<PosProductSearchBarProps> = ({
  codeSearch,
  setCodeSearch,
  productSuggestions,
  onOpenScanner,
  onAddProduct,
  onBarcodeOrSkuLookup,
}) => {
  return (
    <div className="p-2 bg-[#DCEAF7] dark:bg-slate-800/90 border-b border-[#9CC2E5] dark:border-slate-700 relative">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (productSuggestions.length === 1) {
            onAddProduct(productSuggestions[0]);
          } else {
            onBarcodeOrSkuLookup(codeSearch);
          }
        }}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
      >
        <div className="relative flex-1">
          <label className="sr-only" htmlFor="pos-product-search">
            Buscar artículo por código EAN, SKU o nombre
          </label>
          <input
            id="pos-product-search"
            name="product-search"
            type="text"
            data-barcode-input="true"
            value={codeSearch}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setCodeSearch(e.target.value)}
            placeholder="Código EAN-13, SKU o nombre del suplemento…"
            className="justi-input w-full pl-9 py-2.5 sm:py-2 text-sm font-semibold bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 dark:border-slate-700"
          />
          <Barcode
            aria-hidden="true"
            className="absolute left-2.5 top-3 sm:top-2.5 h-4 w-4 text-[#1B5E91] dark:text-sky-400"
          />
        </div>
        <div className="grid grid-cols-2 sm:flex gap-1.5">
          <button
            type="submit"
            className="justi-btn-primary py-2 sm:py-1.5 font-bold"
          >
            Agregar Artículo
          </button>
          <button
            type="button"
            onClick={onOpenScanner}
            className="sm:hidden justi-btn-primary py-2 font-bold"
          >
            <Camera className="mr-1 h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            Usar Cámara
          </button>
        </div>
      </form>

      {productSuggestions.length > 0 && (
        <div className="absolute left-2 right-2 mt-1 max-h-64 overflow-y-auto rounded border border-[#4E8EC2] dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl z-30">
          {productSuggestions.map((prod) => (
            <button
              key={prod._id}
              type="button"
              onClick={() => onAddProduct(prod)}
              className="flex w-full items-center justify-between border-b border-slate-100 dark:border-slate-700 px-3 py-2.5 text-left text-xs hover:bg-[#E8F2FC] dark:hover:bg-slate-700"
            >
              <div className="min-w-0 pr-2">
                <span className="font-mono font-bold text-[#1B5E91] dark:text-sky-400 mr-1.5">
                  [{prod.sku}]
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {prod.name}
                </span>
                {prod.barcode && (
                  <span className="block sm:inline sm:ml-2 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    EAN: {prod.barcode}
                  </span>
                )}
              </div>
              <span className="shrink-0 font-bold text-emerald-800 dark:text-emerald-300">
                ${formatPesos(prod.price)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
