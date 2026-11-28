import React from 'react';
import { CategoryItem } from '../../../types/domain.types';

interface CategoryFormProps {
  editingCat: CategoryItem | null;
  name: string;
  slug: string;
  colorHex: string;
  sortOrder: string;
  saving: boolean;
  onNameChange: (val: string) => void;
  onSlugChange: (val: string) => void;
  onColorChange: (val: string) => void;
  onSortOrderChange: (val: string) => void;
  onCancelEdit: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CategoryForm: React.FC<CategoryFormProps> = ({
  editingCat,
  name,
  slug,
  colorHex,
  sortOrder,
  saving,
  onNameChange,
  onSlugChange,
  onColorChange,
  onSortOrderChange,
  onCancelEdit,
  onSubmit,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded border border-[#80AED8] bg-white dark:bg-slate-800 p-3 space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="font-bold text-[#1B5E91] dark:text-sky-300">
          {editingCat
            ? `Editando categoría: ${editingCat.name}`
            : 'Nueva Categoría'}
        </span>
        {editingCat && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-[11px] font-semibold text-slate-600 hover:underline"
          >
            Cancelar edición
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
        <div className="sm:col-span-2">
          <label className="block font-semibold mb-1">Nombre *:</label>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Ej: Bebidas Sin Alcohol"
            className="justi-input w-full"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Slug *:</label>
          <input
            type="text"
            required
            minLength={2}
            value={slug}
            onChange={(e) => onSlugChange(e.target.value)}
            placeholder="bebidas-sin-alcohol"
            className="justi-input w-full font-mono"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block font-semibold mb-1">Color:</label>
            <input
              type="color"
              value={colorHex}
              onChange={(e) => onColorChange(e.target.value)}
              className="h-7 w-full rounded border border-slate-400 cursor-pointer"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Orden:</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => onSortOrderChange(e.target.value)}
              className="justi-input w-full"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="justi-btn-primary py-1.5 px-3 font-bold disabled:opacity-50"
      >
        {saving
          ? 'Guardando...'
          : editingCat
            ? 'Actualizar Categoría'
            : 'Crear Categoría'}
      </button>
    </form>
  );
};
