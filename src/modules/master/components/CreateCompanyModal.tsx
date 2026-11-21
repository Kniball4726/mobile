import React from 'react';
import { Building2, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { CreateCompanyFormValues } from '../hooks/useCompaniesManager';

interface CreateCompanyModalProps {
  isOpen: boolean;
  creating: boolean;
  formValues: CreateCompanyFormValues;
  onChangeField: <K extends keyof CreateCompanyFormValues>(
    field: K,
    value: CreateCompanyFormValues[K],
  ) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CreateCompanyModal: React.FC<CreateCompanyModalProps> = ({
  isOpen,
  creating,
  formValues,
  onChangeField,
  onClose,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700 mb-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold text-base text-slate-800 dark:text-slate-100">
              Registrar Nueva Empresa (Tenant)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nombre de Fantasía / Comercial *
            </label>
            <input
              type="text"
              value={formValues.name}
              onChange={(e) => onChangeField('name', e.target.value)}
              required
              placeholder="Ej. Sucursal Centro"
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Razón Social Legal *
            </label>
            <input
              type="text"
              value={formValues.legalName}
              onChange={(e) => onChangeField('legalName', e.target.value)}
              required
              placeholder="Ej. Nutrición y Deportes S.R.L."
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              CUIT de la Empresa (11 dígitos) *
            </label>
            <input
              type="text"
              value={formValues.cuit}
              onChange={(e) => onChangeField('cuit', e.target.value)}
              required
              placeholder="Ej. 30-71234567-1"
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Validado automáticamente con el algoritmo oficial de AFIP (Módulo
              11).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email de Contacto
              </label>
              <input
                type="email"
                value={formValues.email}
                onChange={(e) => onChangeField('email', e.target.value)}
                placeholder="contacto@empresa.com"
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Teléfono
              </label>
              <input
                type="text"
                value={formValues.phone}
                onChange={(e) => onChangeField('phone', e.target.value)}
                placeholder="+54 11 ..."
                className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Dirección Comercial
            </label>
            <input
              type="text"
              value={formValues.address}
              onChange={(e) => onChangeField('address', e.target.value)}
              placeholder="Av. Santa Fe 2345, CABA"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Ruta o URL del Logotipo
            </label>
            <input
              type="text"
              value={formValues.logoUrl}
              onChange={(e) => onChangeField('logoUrl', e.target.value)}
              placeholder="/justi-logo.svg o URL web"
              className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none font-mono"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              disabled={creating}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={creating}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow transition disabled:opacity-50"
            >
              {creating ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Registrando...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Crear Empresa</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
