import React from 'react';
import { FolderTree, X } from 'lucide-react';
import { CategoryItem } from '../../../types/domain.types';
import { CategoriesListTable } from './CategoriesListTable';
import { CategoryForm } from './CategoryForm';
import { useCategoryManager } from '../hooks/useCategoryManager';

interface CategoriesManagerModalProps {
  isOpen: boolean;
  token: string;
  categories: CategoryItem[];
  onChanged: () => Promise<void>;
  onClose: () => void;
}

export const CategoriesManagerModal: React.FC<CategoriesManagerModalProps> = ({
  isOpen,
  token,
  categories,
  onChanged,
  onClose,
}) => {
  const cat = useCategoryManager({
    isOpen,
    token,
    onChanged,
  });

  if (!isOpen) return null;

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
          {cat.localError && (
            <div className="justi-alert-error">{cat.localError}</div>
          )}

          {/* Formulario de Alta y Edición */}
          <CategoryForm
            editingCat={cat.editingCat}
            name={cat.name}
            slug={cat.slug}
            colorHex={cat.colorHex}
            sortOrder={cat.sortOrder}
            saving={cat.saving}
            onNameChange={cat.handleNameChange}
            onSlugChange={(val) => {
              cat.setSlugTouched(true);
              cat.setSlug(val);
            }}
            onColorChange={cat.setColorHex}
            onSortOrderChange={cat.setSortOrder}
            onCancelEdit={cat.resetForm}
            onSubmit={cat.handleSave}
          />

          {/* Tabla de Categorías Registradas */}
          <CategoriesListTable
            categories={categories}
            onEdit={cat.handleEditSelect}
            onDelete={(c) => void cat.handleDelete(c)}
          />
        </div>
      </div>
    </div>
  );
};
