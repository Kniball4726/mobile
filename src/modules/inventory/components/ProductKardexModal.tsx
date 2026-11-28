import React from 'react';
import { History, X } from 'lucide-react';
import {
  InventoryMovementRecord,
  InventoryMovementType,
} from '../../../services/api/inventory.api';
import { ProductItem } from '../../../types/domain.types';

interface ProductKardexModalProps {
  product: ProductItem | null;
  movements: InventoryMovementRecord[];
  loading: boolean;
  typeFilter: InventoryMovementType | '';
  onTypeFilterChange: (val: InventoryMovementType | '') => void;
  fromDate: string;
  onFromDateChange: (val: string) => void;
  toDate: string;
  onToDateChange: (val: string) => void;
  page: number;
  hasNextPage: boolean;
  onPageChange: (nextPage: number) => void;
  onClose: () => void;
}

const TYPE_BADGES: Record<string, { label: string; cls: string }> = {
  SALE: {
    label: 'VENTA POS',
    cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200',
  },
  RESTOCK: {
    label: 'REPOSICIÓN',
    cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200',
  },
  RETURN: {
    label: 'DEVOLUCIÓN',
    cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
  },
  ADJUSTMENT: {
    label: 'AJUSTE',
    cls: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200',
  },
  INITIAL: {
    label: 'INICIAL',
    cls: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
  },
};

export const ProductKardexModal: React.FC<ProductKardexModalProps> = ({
  product,
  movements,
  loading,
  typeFilter,
  onTypeFilterChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  page,
  hasNextPage,
  onPageChange,
  onClose,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl max-h-[85vh] rounded-lg border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col">
        <div className="bg-[#1B5E91] text-white px-4 py-3 flex items-center justify-between text-xs font-bold">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4" />
            <span>Kardex de Inventario — {product.name}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-slate-600 dark:text-slate-300">
              SKU: <strong>{product.sku}</strong>
            </span>
            <span className="font-bold text-[#1B5E91] dark:text-sky-300">
              Stock actual: {product.stock} {product.unit}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <select
              value={typeFilter}
              onChange={(e) =>
                onTypeFilterChange(e.target.value as InventoryMovementType | '')
              }
              className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-slate-800 dark:text-slate-100"
            >
              <option value="">Todos los tipos</option>
              <option value="SALE">VENTA POS</option>
              <option value="RESTOCK">REPOSICIÓN</option>
              <option value="ADJUSTMENT">AJUSTE</option>
              <option value="RETURN">DEVOLUCIÓN</option>
              <option value="INITIAL">INICIAL</option>
            </select>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
              className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-slate-800 dark:text-slate-100"
            />
            <input
              type="date"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {loading ? (
            <div className="py-10 text-center text-xs text-slate-500">
              Cargando historial de movimientos...
            </div>
          ) : movements.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500">
              Sin movimientos registrados todavía para este producto.
            </div>
          ) : (
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-300 dark:border-slate-700 text-left text-[11px] text-slate-600 dark:text-slate-400">
                  <th className="py-1.5 px-2">Fecha</th>
                  <th className="py-1.5 px-2">Tipo</th>
                  <th className="py-1.5 px-2 text-right">Delta</th>
                  <th className="py-1.5 px-2 text-right">Stock</th>
                  <th className="py-1.5 px-2">Notas</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((mov) => {
                  const badge = TYPE_BADGES[mov.type] || TYPE_BADGES.INITIAL;
                  const isPos = mov.quantityDelta > 0;
                  return (
                    <tr
                      key={mov._id}
                      className="border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                    >
                      <td className="py-1.5 px-2 whitespace-nowrap font-mono text-[11px]">
                        {new Date(mov.createdAt).toLocaleString('es-AR')}
                      </td>
                      <td className="py-1.5 px-2">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </td>
                      <td
                        className={`py-1.5 px-2 text-right font-mono font-bold ${
                          isPos
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {isPos ? `+${mov.quantityDelta}` : mov.quantityDelta}
                      </td>
                      <td className="py-1.5 px-2 text-right font-mono text-[11px]">
                        {mov.previousStock} → <strong>{mov.newStock}</strong>
                      </td>
                      <td className="py-1.5 px-2 text-[11px] text-slate-600 dark:text-slate-400">
                        {mov.notes || '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-300">
            Página {page} · {movements.length} movimiento(s)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => onPageChange(Math.max(1, page - 1))}
              className="rounded border border-slate-300 dark:border-slate-600 px-2.5 py-1 font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              type="button"
              disabled={!hasNextPage || loading}
              onClick={() => onPageChange(page + 1)}
              className="rounded border border-slate-300 dark:border-slate-600 px-2.5 py-1 font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
