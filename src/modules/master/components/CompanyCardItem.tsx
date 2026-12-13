import React from 'react';
import {
  CreditCard,
  FileText,
  PauseCircle,
  PlayCircle,
  Settings2,
} from 'lucide-react';
import { CompanyRecord } from '../../../types/domain.types';

interface CompanyCardItemProps {
  company: CompanyRecord;
  onToggleStatus: (company: CompanyRecord) => void;
  onTogglePosPause?: (company: CompanyRecord) => void;
  onConfigure: (company: CompanyRecord) => void;
}

export const CompanyCardItem: React.FC<CompanyCardItemProps> = ({
  company,
  onToggleStatus,
  onTogglePosPause,
  onConfigure,
}) => {
  const isActive = company.status === 'ACTIVE';

  return (
    <div
      className={`p-4 rounded-xl border transition-all ${
        isActive
          ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 shadow-sm'
          : 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800/60 opacity-80'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0 shadow-sm">
            <img
              src={company.branding?.logoUrl || '/justi-logo.svg'}
              alt={company.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                {company.name}
              </h3>
              {company.isDefault && (
                <span className="text-[10px] bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-extrabold px-1.5 py-0.5 rounded">
                  PREDETERMINADA
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {company.legalName}
            </p>
          </div>
        </div>

        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
            isActive
              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-300'
              : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 border-red-300'
          }`}
        >
          {isActive ? 'ACTIVA' : 'SUSPENDIDA'}
        </span>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-medium text-slate-500">CUIT:</span>
          <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
            {company.cuitFormatted || company.cuit}
          </span>
        </div>

        {company.email && (
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-500">Email:</span>
            <span className="truncate max-w-[200px]">{company.email}</span>
          </div>
        )}
      </div>

      {/* Badges de integraciones independientes */}
      <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
          <FileText className="h-3 w-3 text-blue-500" />
          AFIP {company.afipEnabled ? 'OK' : 'Pendiente'}
        </span>

        <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
          <CreditCard className="h-3 w-3 text-sky-500" />
          Mercado Pago {company.mercadoPagoEnabled ? 'OK' : 'Pendiente'}
        </span>

        {company.posPaused && (
          <span
            title={company.posPausedReason || 'POS en pausa'}
            className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700"
          >
            POS Pausado
          </span>
        )}

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onConfigure(company)}
            aria-label={`Configurar ${company.name}`}
            className="text-xs font-semibold text-blue-600 dark:text-sky-400 hover:underline flex items-center gap-1 transition"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>Configurar</span>
          </button>

          {onTogglePosPause && (
            <button
              type="button"
              onClick={() => onTogglePosPause(company)}
              className="text-xs font-semibold text-blue-600 dark:text-sky-400 hover:underline flex items-center gap-1 transition"
              title={
                company.posPaused
                  ? 'Reanudar ventas POS de esta empresa'
                  : 'Pausar temporalmente POS de esta empresa'
              }
            >
              {company.posPaused ? (
                <>
                  <PlayCircle className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Reanudar POS</span>
                </>
              ) : (
                <>
                  <PauseCircle className="h-3.5 w-3.5 text-amber-500" />
                  <span>Pausar POS</span>
                </>
              )}
            </button>
          )}

          {!company.isDefault && (
            <button
              type="button"
              onClick={() => onToggleStatus(company)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 transition"
              title={isActive ? 'Suspender empresa' : 'Activar empresa'}
            >
              {isActive ? (
                <>
                  <PauseCircle className="h-3.5 w-3.5 text-amber-500" />
                  <span>Suspender</span>
                </>
              ) : (
                <>
                  <PlayCircle className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Activar</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
