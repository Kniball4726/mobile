import React from 'react';
import { Building2, Lock } from 'lucide-react';
import { BranchType, UserRecord } from '../../../types/domain.types';

interface UsersTableProps {
  users: UserRecord[];
  isMaster: boolean;
  onBranchChange: (
    userId: string,
    userName: string,
    newBranch: BranchType,
  ) => void;
}

export const UsersTable: React.FC<UsersTableProps> = ({
  users,
  isMaster,
  onBranchChange,
}) => {
  return (
    <div className="border border-[#80AED8] bg-white overflow-x-auto">
      <div className="justi-section-header flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-left sm:text-center">
        <span className="flex items-center gap-1.5">
          <Building2 className="h-4 w-4 shrink-0" />
          {isMaster
            ? 'Operadores Registrados (Asignación de Sucursal y Empresa)'
            : 'Operadores Registrados (Asignación de Sucursal)'}
        </span>
        <span className="text-[11px] font-normal flex items-center gap-1">
          <Lock className="h-3 w-3 shrink-0" />
          <span>
            La sucursal elegida aquí queda bloqueada para el Vendedor y el CRM
          </span>
        </span>
      </div>

      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
            <th className="py-2 px-3">Operador</th>
            <th className="py-2 px-3">Email</th>
            {isMaster && <th className="py-2 px-3">Empresa (Tenant)</th>}
            <th className="py-2 px-3">Rol</th>
            <th className="py-2 px-3">Sucursal Asignada (Enum)</th>
            <th className="py-2 px-3">Estado</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, idx) => (
            <tr
              key={u._id}
              className={`border-b border-slate-200 ${
                idx % 2 === 0 ? 'justi-table-row-even' : 'justi-table-row-odd'
              }`}
            >
              <td className="py-2 px-3 font-bold text-slate-900">
                {u.fullName}
              </td>
              <td className="py-2 px-3 font-mono text-[11px]">{u.email}</td>
              {isMaster && (
                <td className="py-2 px-3">
                  <span className="inline-flex items-center gap-1 rounded bg-amber-50 border border-amber-300 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    <Building2 className="h-3 w-3 text-amber-600 shrink-0" />
                    {u.companyName || 'Sin empresa'}
                  </span>
                </td>
              )}
              <td className="py-2 px-3">
                <span className="rounded bg-[#DCEAF7] border border-[#9CC2E5] px-2 py-0.5 text-[11px] font-bold text-[#1B5E91]">
                  {u.role}
                </span>
              </td>
              <td className="py-2 px-3">
                <select
                  value={u.branch || 'LOCALES'}
                  onChange={(e) =>
                    onBranchChange(
                      u._id,
                      u.fullName,
                      e.target.value as BranchType,
                    )
                  }
                  className="justi-select font-bold text-[#1B5E91] w-36"
                >
                  <option value="LOCALES">LOCALES</option>
                  <option value="CARRERAS">CARRERAS</option>
                </select>
              </td>
              <td className="py-2 px-3">
                <span className="rounded bg-emerald-100 border border-emerald-400 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  ACTIVO
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
