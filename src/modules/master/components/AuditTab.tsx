import React from 'react';
import { RefreshCw } from 'lucide-react';
import { AuditLogRecord, CompanyRecord } from '../../../types/domain.types';
import { AuditLogsTable } from './AuditLogsTable';

interface AuditTabProps {
  auditLogs: AuditLogRecord[];
  companies: CompanyRecord[];
  companyFilter: string;
  onCompanyFilterChange: (val: string) => void;
  actionFilter: string;
  onActionFilterChange: (val: string) => void;
  loading?: boolean;
  onRefresh: () => void;
}

export const AuditTab: React.FC<AuditTabProps> = ({
  auditLogs,
  companies,
  companyFilter,
  onCompanyFilterChange,
  actionFilter,
  onActionFilterChange,
  loading = false,
  onRefresh,
}) => {
  return (
    <div className="space-y-3 animate-in fade-in duration-150">
      <div className="justi-filter-bar flex flex-wrap items-center justify-between gap-2 text-xs rounded-sm">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={companyFilter}
            onChange={(e) => onCompanyFilterChange(e.target.value)}
            className="rounded border border-slate-400 bg-white dark:bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            <option value="">(Todas las empresas)</option>
            {companies.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={actionFilter}
            onChange={(e) => onActionFilterChange(e.target.value)}
            placeholder="Acción exacta (ej. SALE_CANCELLED)"
            className="w-56 rounded border border-slate-400 bg-white dark:bg-slate-800 px-2 py-1 text-xs text-slate-900 dark:text-slate-100"
          />
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="justi-btn-primary px-3 py-1.5 text-xs flex items-center gap-1.5 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Filtrar / Actualizar
        </button>
      </div>

      {/* Bitácora de Auditoría Inmutable */}
      <AuditLogsTable auditLogs={auditLogs} companies={companies} />
    </div>
  );
};
