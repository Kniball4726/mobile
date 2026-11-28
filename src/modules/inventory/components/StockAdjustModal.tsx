import React, { useEffect, useState } from 'react';
import { PackagePlus, X } from 'lucide-react';
import { ProductItem } from '../../../types/domain.types';

interface StockAdjustModalProps {
  product: ProductItem | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    productId: string;
    type: 'RESTOCK' | 'ADJUSTMENT' | 'RETURN';
    quantityDelta: number;
    notes?: string;
  }) => Promise<void>;
}

export const StockAdjustModal: React.FC<StockAdjustModalProps> = ({
  product,
  saving,
  onClose,
  onSubmit,
}) => {
  const [type, setType] = useState<'RESTOCK' | 'ADJUSTMENT' | 'RETURN'>('RESTOCK');
  const [deltaInput, setDeltaInput] = useState('10');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (product) {
      setType('RESTOCK');
      setDeltaInput('10');
      setNotes('');
    }
  }, [product]);

  if (!product) return null;

  const delta = Number(deltaInput);
  const isValidDelta = !isNaN(delta) && delta !== 0;
  const projectedStock = isValidDelta ? product.stock + delta : product.stock;
  const wouldBeNegative = projectedStock < 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidDelta || wouldBeNegative) return;
    await onSubmit({
      productId: product._id,
      type,
      quantityDelta: delta,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-lg border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="bg-[#1B5E91] text-white px-4 py-3 flex items-center justify-between text-xs font-bold">
          <div className="flex items-center gap-2">
            <PackagePlus className="h-4 w-4" />
            <span>Ajuste de Stock (ACID Kardex)</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3 text-xs">
          <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <p className="font-bold text-slate-900 dark:text-slate-100">
              {product.name}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              SKU: {product.sku} • Stock actual: <strong>{product.stock}</strong> (Mín: {product.minStockAlert ?? 5})
            </p>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              Tipo de Movimiento
            </label>
            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value as 'RESTOCK' | 'ADJUSTMENT' | 'RETURN')
              }
              className="justi-select w-full font-semibold bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            >
              <option value="RESTOCK">Ingreso / Reposición de Mercadería (+)</option>
              <option value="ADJUSTMENT">Ajuste de Inventario (+/-)</option>
              <option value="RETURN">Devolución a Stock (+)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              Cantidad (usar signo negativo para descontar, ej. -3)
            </label>
            <input
              type="number"
              step="1"
              required
              value={deltaInput}
              onChange={(e) => setDeltaInput(e.target.value)}
              className="justi-input w-full font-mono font-bold text-right bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            />
            <p
              className={`text-[11px] mt-1 font-semibold ${
                wouldBeNegative
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {wouldBeNegative
                ? 'El stock resultante no puede ser negativo.'
                : `Stock proyectado tras ajuste: ${projectedStock}`}
            </p>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              Motivo / Comprobante de Proveedor (opcional)
            </label>
            <input
              type="text"
              placeholder="Ej. Remito proveedor #4512 o conteo físico semanal"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="justi-input w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || !isValidDelta || wouldBeNegative}
              className="justi-btn-primary font-bold disabled:opacity-50"
            >
              {saving ? 'Guardando...' : 'Confirmar Ajuste ACID'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
