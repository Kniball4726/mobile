import React from 'react';
import { Building2, ShieldCheck, X } from 'lucide-react';
import { CompanyRecord, UserProfile } from '../../types/domain.types';
import { BrandLogo } from './BrandLogo';
import { TenantSwitcher } from './TenantSwitcher';

interface DrawerHeaderProps {
  user: UserProfile;
  isMaster: boolean;
  isCajaOpen: boolean;
  companies: CompanyRecord[];
  selectedCompanyId: string;
  onSelectCompany?: (companyId: string) => void;
  onClose: () => void;
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  user,
  isMaster,
  isCajaOpen,
  companies,
  selectedCompanyId,
  onSelectCompany,
  onClose,
}) => (
  <div className="bg-gradient-to-r from-[#1B5E91] to-[#3B82F6] dark:from-slate-800 dark:to-slate-900 p-4 text-white">
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <BrandLogo isMaster={isMaster} variant="drawer" />
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar menú de navegación"
        className="p-1 rounded-md text-white/90 hover:bg-white/20 hover:text-white transition"
        title="Cerrar menú"
      >
        <X className="h-5 w-5" />
      </button>
    </div>

    <div className="rounded bg-white/10 dark:bg-slate-800/80 p-2.5 backdrop-blur-xs border border-white/20 dark:border-slate-700">
      <p className="text-xs font-bold truncate">{user.fullName}</p>
      <p className="text-[11px] text-white/80 dark:text-slate-400 truncate mb-1.5">
        {user.email}
      </p>
      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
        <span className="rounded bg-white dark:bg-slate-700 px-1.5 py-0.5 font-extrabold text-[#1B5E91] dark:text-blue-300">
          {user.role}
        </span>
        {isMaster ? (
          <span className="rounded bg-amber-400 text-slate-900 px-2 py-0.5 font-extrabold flex items-center gap-1 shadow-xs">
            <ShieldCheck className="h-3 w-3" />
            GOBERNANZA SAAS
          </span>
        ) : (
          <>
            {user.companyName && (
              <span className="rounded bg-sky-200 text-sky-950 dark:bg-sky-800 dark:text-sky-100 px-1.5 py-0.5 font-bold flex items-center gap-1 truncate max-w-[160px]">
                <Building2 className="h-3 w-3 shrink-0" />
                <span className="truncate">{user.companyName}</span>
              </span>
            )}
            <span className="rounded bg-emerald-400/90 text-slate-900 px-1.5 py-0.5 font-bold flex items-center gap-1">
              {user.branch || 'LOCALES'}
            </span>
            <span
              className={`rounded px-1.5 py-0.5 font-bold ${
                isCajaOpen
                  ? 'bg-emerald-200 text-emerald-950'
                  : 'bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
              }`}
            >
              {isCajaOpen ? 'Caja Abierta' : 'Caja Cerrada'}
            </span>
          </>
        )}
      </div>

      {isMaster && (
        <TenantSwitcher
          companies={companies}
          selectedCompanyId={selectedCompanyId}
          onSelectCompany={(id) => onSelectCompany?.(id)}
          variant="full"
        />
      )}
    </div>
  </div>
);
