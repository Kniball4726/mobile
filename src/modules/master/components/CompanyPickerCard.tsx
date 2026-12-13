import React from 'react';
import { Building2, CreditCard, FileText } from 'lucide-react';
import { CompanyRecord } from '../../../types/domain.types';

interface CompanyPickerCardProps {
  company: CompanyRecord;
  isSelected: boolean;
  onSelect: (companyId: string) => void;
}

export const CompanyPickerCard: React.FC<CompanyPickerCardProps> = ({
  company,
  isSelected,
  onSelect,
}) => {
  const isActive = company.status === 'ACTIVE';

  return (
    <button
      type="button"
      onClick={() => onSelect(company._id)}
      aria-pressed={isSelected}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        isSelected
          ? 'bg-[#DCEAF7] border-[#1B5E91] ring-2 ring-[#1B5E91]/40 shadow-sm'
          : isActive
            ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm'
            : 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800/60 opacity-80'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-11 w-11 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0 shadow-sm overflow-hidden">
            <img
              src={company.branding?.logoUrl || '/justi-logo.svg'}
              alt={company.name}
              className="max-h-8 max-w-8 object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-slate-800 dark:text-slate-100 truncate">
                {company.name}
              </span>
              {company.isDefault && (
                <span className="text-[10px] bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-extrabold px-1.5 py-0.5 rounded">
                  PREDETERMINADA
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {company.legalName}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              CUIT: {company.cuitFormatted || company.cuit}
            </p>
          </div>
        </div>

        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${
            isActive
              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-300'
              : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 border-red-300'
          }`}
        >
          {isActive ? 'ACTIVA' : 'SUSPENDIDA'}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
          <FileText className="h-3 w-3 text-blue-500" />
          AFIP {company.afipEnabled ? 'OK' : 'Pendiente'}
        </span>

        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
          <CreditCard className="h-3 w-3 text-sky-500" />
          Mercado Pago {company.mercadoPagoEnabled ? 'OK' : 'Pendiente'}
        </span>

        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
          <Building2 className="h-3 w-3" /> Empresa
        </span>
      </div>
    </button>
  );
};
