import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { CategoryItem } from '../../../types/domain.types';

interface CategoriesListTableProps {
  categories: CategoryItem[];
  onEdit: (cat: CategoryItem) => void;
  onDelete: (cat: CategoryItem) => void;
}

export const CategoriesListTable: React.FC<CategoriesListTableProps> = ({
  categories,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="border border-[#80AED8] bg-white dark:bg-slate-800 overflow-x-auto">
      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
            <th className="py-1.5 px-2">Color</th>
            <th className="py-1.5 px-2">Nombre</th>
            <th className="py-1.5 px-2">Slug</th>
            <th className="py-1.5 px-2 text-center">Orden</th>
            <th className="py-1.5 px-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="py-4 text-center text-slate-500 italic"
              >
                No hay categorías registradas.
              </td>
            </tr>
          ) : (
            categories.map((cat, idx) => (
              <tr
                key={cat._id}
                className={`border-b border-slate-200 ${
                  idx % 2 === 0 ? 'justi-table-row-even' : 'justi-table-row-odd'
                }`}
              >
                <td className="py-1.5 px-2">
                  <span
                    className="inline-block h-4 w-6 rounded border border-slate-400 align-middle"
                    style={{ backgroundColor: cat.colorHex || '#2563EB' }}
                  />
                </td>
                <td className="py-1.5 px-2 font-bold">{cat.name}</td>
                <td className="py-1.5 px-2 font-mono text-[11px]">{cat.slug}</td>
                <td className="py-1.5 px-2 text-center">
                  {cat.sortOrder ?? 0}
                </td>
                <td className="py-1.5 px-2 text-center space-x-1">
                  <button
                    type="button"
                    onClick={() => onEdit(cat)}
                    className="justi-btn-primary text-[11px] py-0.5 px-2 inline-flex items-center gap-1"
                  >
                    <Pencil className="h-3 w-3" />
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(cat)}
                    className="inline-flex items-center gap-1 rounded border border-red-300 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3 w-3" />
                    Desactivar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
