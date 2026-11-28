import { useEffect, useState } from 'react';
import { CatalogApi } from '../../../services/api.service';
import { CategoryItem } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

export function buildCategorySlug(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface UseCategoryManagerParams {
  isOpen: boolean;
  token: string;
  onChanged: () => Promise<void>;
}

export function useCategoryManager({
  isOpen,
  token,
  onChanged,
}: UseCategoryManagerParams) {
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

  return {
    editingCat,
    name,
    setName,
    slug,
    setSlug,
    setSlugTouched,
    colorHex,
    setColorHex,
    sortOrder,
    setSortOrder,
    saving,
    localError,
    resetForm,
    handleNameChange,
    handleEditSelect,
    handleSave,
    handleDelete,
  };
}
