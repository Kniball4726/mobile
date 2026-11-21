import React from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { CompanyRecord } from '../../types/domain.types';

interface TenantSwitcherProps {
  companies: CompanyRecord[];
  selectedCompanyId: string;
  onSelectCompany: (companyId: string) => void;
  variant?: 'compact' | 'full';
}

export const TenantSwitcher: React.FC<TenantSwitcherProps> = ({
  companies,
  selectedCompanyId,
  onSelectCompany,
  variant = 'compact',
}) => {
  if (variant === 'full') {
    return (
      <div className="mt-2.5 pt-2 border-t border-white/20 dark:border-slate-700">
        <label className="text-[10px] font-bold text-white/90 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1 mb-1">
          <Globe className="h-3 w-3 text-amber-300" />
          <span>Contexto de Empresa</span>
        </label>
        <div className="relative">
          <select
            value={selectedCompanyId}
            onChange={(e) => onSelectCompany(e.target.value)}
            className="w-full text-xs font-semibold py-1.5 pl-2.5 pr-7 rounded bg-white/20 dark:bg-slate-800 text-white border border-white/30 dark:border-slate-600 focus:outline-hidden focus:ring-1 focus:ring-amber-300 transition cursor-pointer appearance-none truncate"
            title="Contexto de Empresa / Tenant"
          >
            <option value="" className="bg-[#1B5E91] text-white">
              🌐 Vista Global (Todas las Empresas)
            </option>
            {companies.map((c) => (
              <option
                key={c._id}
                value={c._id}
                className="bg-slate-800 text-white"
              >
                🏢 {c.name} ({c.cuitFormatted || c.cuit})
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-2 h-3.5 w-3.5 text-white/70 pointer-events-none" />
        </div>
      </div>
    );
  }

  return (
    <div className="hidden sm:flex items-center ml-1 lg:ml-2">
      <div className="relative flex items-center">
        <Globe className="absolute left-2 h-3.5 w-3.5 text-blue-200 pointer-events-none" />
        <select
          value={selectedCompanyId}
          onChange={(e) => onSelectCompany(e.target.value)}
          className="text-xs font-semibold pl-6.5 pr-7 py-1 rounded bg-white/15 hover:bg-white/25 focus:bg-[#154670] focus:ring-1 focus:ring-amber-300 text-white border border-white/25 transition cursor-pointer appearance-none shadow-xs max-w-[190px] lg:max-w-[240px] truncate"
          title="Contexto de Empresa / Tenant"
        >
          <option value="" className="bg-[#1B5E91] text-white">
            🌐 Vista Global (Todas)
          </option>
          {companies.map((c) => (
            <option
              key={c._id}
              value={c._id}
              className="bg-slate-800 text-white"
            >
              🏢 {c.name} ({c.cuitFormatted || c.cuit})
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-1.5 h-3.5 w-3.5 text-white/70 pointer-events-none" />
      </div>
    </div>
  );
};
