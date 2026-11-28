import React from 'react';
import { ScrollText } from 'lucide-react';
import { AuditLogRecord, CompanyRecord } from '../../../types/domain.types';

interface AuditLogsTableProps {
  auditLogs: AuditLogRecord[];
  companies?: CompanyRecord[];
}

export const AuditLogsTable: React.FC<AuditLogsTableProps> = ({
  auditLogs,
  companies = [],
}) => {
  const companyMap = new Map(companies.map((c) => [c._id, c.name]));

  return (
    <div className="border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-800 overflow-x-auto">
      <div className="justi-section-header flex items-center gap-1.5">
        <ScrollText className="h-4 w-4" />
        <span>Bitácora de Auditoría Inmutable (audit_logs)</span>
      </div>
      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr className="bg-[#DCEAF7] dark:bg-slate-700 text-[#1B5E91] dark:text-sky-300 border-b border-[#80AED8] dark:border-slate-600">
            <th className="py-1.5 px-2">Fecha / Hora</th>
            <th className="py-1.5 px-2">Acción</th>
            <th className="py-1.5 px-2">Actor</th>
            <th className="py-1.5 px-2">Empresa</th>
            <th className="py-1.5 px-2">Colección</th>
          </tr>
        </thead>
        <tbody>
          {auditLogs.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="py-4 text-center text-slate-500 dark:text-slate-400 italic text-xs"
              >
                No hay eventos de auditoría registrados para el filtro actual.
              </td>
            </tr>
          ) : (
            auditLogs.slice(0, 50).map((log, idx) => (
              <tr
                key={log._id}
                className={`border-b border-slate-200 dark:border-slate-700 ${
                  idx % 2 === 0
                    ? 'justi-table-row-even'
                    : 'justi-table-row-odd'
                }`}
              >
                <td className="py-1.5 px-2 font-mono text-[11px] whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleString('es-AR')}
                </td>
                <td className="py-1.5 px-2 font-bold text-[#1B5E91] dark:text-sky-300">
                  {log.action}
                </td>
                <td className="py-1.5 px-2">{log.actorIdentifier}</td>
                <td className="py-1.5 px-2 text-[11px] text-slate-600 dark:text-slate-300">
                  {log.companyId
                    ? companyMap.get(log.companyId) || log.companyId.slice(-6)
                    : 'Global'}
                </td>
                <td className="py-1.5 px-2 font-mono">
                  {log.targetCollection || '-'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
