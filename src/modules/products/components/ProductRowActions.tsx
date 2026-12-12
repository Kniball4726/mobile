import React from 'react';
import { DollarSign, Edit2, Power } from 'lucide-react';
import { ProductItem } from '../../../types/domain.types';

interface ProductRowActionsProps {
  product: ProductItem;
  variant: 'mobile' | 'desktop';
  onOpenQuickPrice: (product: ProductItem) => void;
  onOpenEditProduct: (product: ProductItem) => void;
  onToggleActive: (product: ProductItem) => void;
}

export const ProductRowActions: React.FC<ProductRowActionsProps> = ({
  product,
  variant,
  onOpenQuickPrice,
  onOpenEditProduct,
  onToggleActive,
}) => {
  if (variant === 'mobile') {
    return (
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onOpenQuickPrice(product)}
          className="justi-btn-primary py-1 px-2.5 text-xs font-bold flex items-center gap-1"
        >
          <DollarSign className="h-3 w-3" />
          Precio
        </button>
        <button
          type="button"
          onClick={() => onOpenEditProduct(product)}
          className="justi-btn-primary py-1 px-2 text-xs"
          title="Editar datos completos"
          aria-label="Editar datos completos del producto"
        >
          <Edit2 className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={() => onToggleActive(product)}
          className={`p-1 rounded border text-xs ${
            product.isActive
              ? 'border-red-300 text-red-700 hover:bg-red-50'
              : 'border-emerald-300 text-emerald-700 hover:bg-emerald-50'
          }`}
          title={product.isActive ? 'Desactivar' : 'Reactivar'}
          aria-label={product.isActive ? 'Desactivar producto' : 'Reactivar producto'}
        >
          <Power className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        type="button"
        onClick={() => onOpenQuickPrice(product)}
        title="Modificar Precio Rápido"
        className="inline-flex items-center gap-0.5 rounded border border-[#80AED8] bg-[#E8F2FC] px-1.5 py-0.5 text-[11px] font-bold text-[#1B5E91] hover:bg-[#CBE3FA]"
      >
        <DollarSign className="h-3 w-3" />
        Precio
      </button>
      <button
        type="button"
        onClick={() => onOpenEditProduct(product)}
        title="Editar Datos"
        aria-label="Editar datos del producto"
        className="rounded border border-[#80AED8] bg-[#E8F2FC] p-1 text-[#1B5E91] hover:bg-[#CBE3FA]"
      >
        <Edit2 className="h-3 w-3" />
      </button>
      <button
        type="button"
        onClick={() => onToggleActive(product)}
        title={product.isActive ? 'Desactivar producto' : 'Reactivar producto'}
        aria-label={product.isActive ? 'Desactivar producto' : 'Reactivar producto'}
        className={`rounded border p-1 ${
          product.isActive
            ? 'border-red-300 text-red-700 hover:bg-red-100'
            : 'border-emerald-300 text-emerald-700 hover:bg-emerald-100'
        }`}
      >
        <Power className="h-3 w-3" />
      </button>
    </div>
  );
};
