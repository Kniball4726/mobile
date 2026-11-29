import React from 'react';
import { Building2, Sparkles, X } from 'lucide-react';
import {
  BranchType,
  CustomerItem,
  CustomerIvaCondition,
} from '../../../types/domain.types';
import { isValidEmail } from '../utils/email-builder';
import { CustomerDiscountSelector } from './CustomerDiscountSelector';
import { CustomerEmailField } from './CustomerEmailField';

interface CustomerModalProps {
  isOpen: boolean;
  modalMode?: 'create' | 'edit' | 'discount';
  editingCustomer: CustomerItem | null;
  formFullName: string;
  setFormFullName: (val: string) => void;
  formEmail: string;
  setFormEmail: (val: string) => void;
  formDni: string;
  setFormDni: (val: string) => void;
  formTaxId: string;
  setFormTaxId: (val: string) => void;
  formIvaCondition: CustomerIvaCondition;
  setFormIvaCondition: (val: CustomerIvaCondition) => void;
  formDiscount: string;
  setFormDiscount: (val: string) => void;
  selectedBranch: BranchType;
  setSelectedBranch: (val: BranchType) => void;
  userBranch: BranchType;
  isBranchLocked: boolean;
  saving: boolean;
  onSave: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const CustomerModal: React.FC<CustomerModalProps> = ({
  isOpen,
  modalMode = 'create',
  editingCustomer,
  formFullName,
  setFormFullName,
  formEmail,
  setFormEmail,
  formDni,
  setFormDni,
  formTaxId,
  setFormTaxId,
  formIvaCondition,
  setFormIvaCondition,
  formDiscount,
  setFormDiscount,
  selectedBranch,
  setSelectedBranch,
  userBranch,
  isBranchLocked,
  saving,
  onSave,
  onClose,
}) => {
  if (!isOpen) return null;

  const isDiscountOnly = modalMode === 'discount';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4">
      <div className="w-full max-w-md overflow-hidden rounded border border-[#4E8EC2] bg-[#E8F2FC] dark:bg-slate-900 shadow-2xl transition-colors">
        {/* Cabecera del Modal */}
        <div className="flex items-center justify-between bg-[#4E8EC2] px-4 py-2.5 text-white">
          <span className="text-sm font-bold flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-300" />
            {modalMode === 'edit'
              ? 'Modificar Datos del Cliente'
              : modalMode === 'discount'
                ? 'Actualizar Descuento CRM (1 Uso)'
                : 'Agregar Cliente CRM con Descuento'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 hover:bg-white/20 transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={onSave} className="p-4 space-y-3.5">
          {/* Nombres y Apellidos */}
          <div>
            <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
              Nombres y Apellidos del Cliente *:
            </label>
            <input
              type="text"
              required
              disabled={isDiscountOnly}
              value={formFullName}
              onChange={(e) => setFormFullName(e.target.value)}
              placeholder="Ej: Alejandro Briozzo"
              className="justi-input w-full disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:cursor-not-allowed"
            />
          </div>

          <CustomerEmailField
            isOpen={isOpen}
            isEditing={isDiscountOnly}
            editingEmail={editingCustomer?.email}
            formEmail={formEmail}
            setFormEmail={setFormEmail}
          />

          {/* Sucursal Asignada */}
          <div>
            <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1 flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 text-[#1B5E91] dark:text-sky-400" />
              Sucursal Asignada:
            </label>
            <select
              value={isBranchLocked ? userBranch : selectedBranch}
              disabled={isBranchLocked}
              onChange={(e) => setSelectedBranch(e.target.value as BranchType)}
              className="justi-select w-full font-bold disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-700 dark:disabled:text-slate-400 disabled:cursor-not-allowed"
            >
              <option value="LOCALES">LOCALES</option>
              <option value="CARRERAS">CARRERAS</option>
            </select>
          </div>

          <CustomerDiscountSelector
            value={formDiscount}
            onChange={setFormDiscount}
          />

          {/* Datos Fiscales / AFIP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
                DNI (opcional):
              </label>
              <input
                type="text"
                maxLength={20}
                value={formDni}
                onChange={(e) => setFormDni(e.target.value)}
                placeholder="Ej: 35123456"
                className="justi-input w-full"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
                CUIT / CUIL (Factura A):
              </label>
              <input
                type="text"
                maxLength={20}
                value={formTaxId}
                onChange={(e) => setFormTaxId(e.target.value)}
                placeholder="Ej: 20351234567"
                className="justi-input w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
              Condición frente al IVA:
            </label>
            <select
              value={formIvaCondition}
              onChange={(e) =>
                setFormIvaCondition(e.target.value as CustomerIvaCondition)
              }
              className="justi-select w-full font-semibold"
            >
              <option value="CONSUMIDOR_FINAL">Consumidor Final</option>
              <option value="MONOTRIBUTO">Monotributo</option>
              <option value="RESPONSABLE_INSCRIPTO">
                Responsable Inscripto (Factura A)
              </option>
              <option value="EXENTO">Sujeto Exento</option>
            </select>
          </div>

          {/* Nota Informativa */}
          <div className="rounded border border-[#9CC2E5] dark:border-slate-700 bg-[#DCEAF7] dark:bg-slate-800/60 p-2 text-[11px] text-[#1B5E91] dark:text-sky-300">
            <strong>Fecha y Hora Automática:</strong> El servidor registrará
            automáticamente el instante exacto de asignación en MongoDB Atlas.
          </div>

          {/* Botones de Acción */}
          <div className="justi-bottom-action-box grid grid-cols-2 gap-2 mt-3">
            <button
              type="submit"
              disabled={
                saving ||
                (!editingCustomer && !isValidEmail(formEmail)) ||
                (modalMode === 'edit' && !isValidEmail(formEmail))
              }
              className="justi-btn-primary py-2 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving
                ? 'Guardando...'
                : modalMode === 'edit'
                  ? 'Guardar Cambios'
                  : modalMode === 'discount'
                    ? 'Actualizar Descuento'
                    : 'Guardar Cliente'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="justi-btn-primary py-2"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
