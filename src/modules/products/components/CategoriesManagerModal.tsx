import React, { useEffect, useState } from 'react';
import { FolderTree, Pencil, Trash2, X } from 'lucide-react';
import { CatalogApi } from '../../../services/api.service';
import { CategoryItem } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

interface CategoriesManagerModalProps {
  isOpen: boolean;
  token: string;
  categories: CategoryItem[];
  onChanged: () => Promise<void>;
  onClose: () => void;
}

function buildCategorySlug(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const CategoriesManagerModal: React.FC<CategoriesManagerModalProps> = ({
  isOpen,
  token,
  categories,
  onChanged,
  onClose,
}) => {
  const [editingCat, setEditingCat] = useState<CategoryItem | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [colorHex, setColorHex] = useState('#2563EB');
  const [sortOrder, setSortOrder] = useState('0');
  const [saving, setSaving] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const resetForm = () => {
    setEditingCat(null);
    setName('');
    setSlug('');
    setSlugTouched(false);
    setColorHex('#2563EB');
    setSortOrder('0');
    setLocalError(null);
  };

  useEffect(() => {
    if (isOpen) {
      resetForm();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingCat && !slugTouched) {
      setSlug(buildCategorySlug(val));
    }
  };

  const handleEditSelect = (cat: CategoryItem) => {
    setEditingCat(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setSlugTouched(true);
    setColorHex(cat.colorHex || '#2563EB');
    setSortOrder(String(cat.sortOrder ?? 0));
    setLocalError(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    const normalizedSlug = buildCategorySlug(slug || name);
    if (normalizedSlug.length < 2) {
      setLocalError('El slug debe tener al menos 2 caracteres válidos.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: normalizedSlug,
        colorHex,
        sortOrder: Number.parseInt(sortOrder, 10) || 0,
      };
      if (editingCat) {
        await CatalogApi.updateCategory(token, editingCat._id, payload);
      } else {
        await CatalogApi.createCategory(token, payload);
      }
      resetForm();
      await onChanged();
    } catch (err: unknown) {
      setLocalError(getErrorMessage(err, 'No se pudo guardar la categoría.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat: CategoryItem) => {
    if (
      !window.confirm(
        `¿Desactivar la categoría "${cat.name}"? Requiere no tener productos activos asociados.`,
      )
    ) {
      return;
    }
    setLocalError(null);
    setSaving(true);
    try {
      await CatalogApi.deleteCategory(token, cat._id);
      if (editingCat?._id === cat._id) {
        resetForm();
      }
      await onChanged();
    } catch (err: unknown) {
      setLocalError(
        getErrorMessage(
          err,
          'No se pudo desactivar la categoría. Verifique si tiene productos asociados.',
        ),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4">
      <div className="w-full max-w-2xl overflow-hidden rounded border border-[#4E8EC2] bg-[#E8F2FC] dark:bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between bg-[#4E8EC2] px-4 py-2.5 text-white">
          <span className="text-sm font-bold flex items-center gap-1.5">
            <FolderTree className="h-4 w-4" />
            Gestión de Categorías del Catálogo
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 hover:bg-white/20 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 text-xs max-h-[82vh] overflow-y-auto">
          {localError && <div className="justi-alert-error">{localError}</div>}

          <form
            onSubmit={handleSave}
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
                  onClick={resetForm}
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
                  onChange={(e) => handleNameChange(e.target.value)}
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
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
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
                    onChange={(e) => setColorHex(e.target.value)}
                    className="h-7 w-full rounded border border-slate-400 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Orden:</label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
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
                        idx % 2 === 0
                          ? 'justi-table-row-even'
                          : 'justi-table-row-odd'
                      }`}
                    >
                      <td className="py-1.5 px-2">
                        <span
                          className="inline-block h-4 w-6 rounded border border-slate-400 align-middle"
                          style={{ backgroundColor: cat.colorHex || '#2563EB' }}
                        />
                      </td>
                      <td className="py-1.5 px-2 font-bold">{cat.name}</td>
                      <td className="py-1.5 px-2 font-mono text-[11px]">
                        {cat.slug}
                      </td>
                      <td className="py-1.5 px-2 text-center">
                        {cat.sortOrder ?? 0}
                      </td>
                      <td className="py-1.5 px-2 text-center space-x-1">
                        <button
                          type="button"
                          onClick={() => handleEditSelect(cat)}
                          className="justi-btn-primary text-[11px] py-0.5 px-2 inline-flex items-center gap-1"
                        >
                          <Pencil className="h-3 w-3" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(cat)}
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
        </div>
      </div>
    </div>
  );
};
