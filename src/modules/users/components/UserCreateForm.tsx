import React from 'react';
import { RefreshCw, UserPlus } from 'lucide-react';
import {
  BranchType,
  CompanyRecord,
  UserRole,
} from '../../../types/domain.types';

interface UserCreateFormProps {
  isMaster: boolean;
  loading: boolean;
  saving: boolean;
  fullName: string;
  setFullName: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  role: Exclude<UserRole, 'MASTER'>;
  setRole: (val: Exclude<UserRole, 'MASTER'>) => void;
  branch: BranchType;
  setBranch: (val: BranchType) => void;
  companies: CompanyRecord[];
  selectedCompanyId: string;
  setSelectedCompanyId: (val: string) => void;
  onRefresh: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const UserCreateForm: React.FC<UserCreateFormProps> = ({
  isMaster,
  loading,
  saving,
  fullName,
  setFullName,
  email,
  setEmail,
  password,
  setPassword,
  role,
  setRole,
  branch,
  setBranch,
  companies,
  selectedCompanyId,
  setSelectedCompanyId,
  onRefresh,
  onSubmit,
}) => {
  return (
    <div className="border border-[#80AED8] bg-[#E8F2FC]">
      <div className="justi-section-header flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <UserPlus className="h-4 w-4" />
          {isMaster
            ? 'Crear Operador (Vendedor / CRM / Admin) y Asignar Sucursal'
            : 'Crear Operador (Vendedor / CRM) y Asignar Sucursal'}
        </span>
        <button
          type="button"
          onClick={onRefresh}
          className="rounded bg-white/20 p-1 hover:bg-white/30"
          title="Actualizar lista"
          aria-label="Actualizar lista de usuarios"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <form
        onSubmit={onSubmit}
        className={`p-3 grid grid-cols-1 sm:grid-cols-2 ${
          isMaster ? 'lg:grid-cols-7' : 'lg:grid-cols-6'
        } gap-2.5 items-end text-xs`}
      >
        <div>
          <label className="block font-bold text-[#1B5E91] mb-1">
            Nombre Completo *:
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ej: Martín Vendedor"
            className="justi-input w-full"
          />
        </div>

        <div>
          <label className="block font-bold text-[#1B5E91] mb-1">
            Email *:
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vendedor@justimobile.com"
            className="justi-input w-full"
          />
        </div>

        <div>
          <label className="block font-bold text-[#1B5E91] mb-1">
            Clave de Acceso *:
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            className="justi-input w-full"
          />
        </div>

        <div>
          <label className="block font-bold text-[#1B5E91] mb-1">
            Rol del Operador *:
          </label>
          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as Exclude<UserRole, 'MASTER'>)
            }
            className="justi-select w-full font-bold"
          >
            <option value="CASHIER">CASHIER (Vendedor POS)</option>
            <option value="CRM">CRM (Carga Clientes)</option>
            {isMaster && <option value="ADMIN">ADMIN (Administrador)</option>}
          </select>
        </div>

        {isMaster && (
          <div>
            <label className="block font-bold text-[#1B5E91] mb-1">
              Empresa Asignada *:
            </label>
            <select
              value={selectedCompanyId}
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              required
              className="justi-select w-full font-bold bg-amber-50 border-amber-300 text-amber-900"
            >
              <option value="">-- Seleccionar --</option>
              {companies
                .filter((c) => c.status === 'ACTIVE')
                .map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} {c.isDefault ? '(Default)' : ''}
                  </option>
                ))}
            </select>
          </div>
        )}

        <div>
          <label className="block font-bold text-[#1B5E91] mb-1">
            Sucursal Asignada *:
          </label>
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value as BranchType)}
            className="justi-select w-full font-bold text-[#1B5E91]"
          >
            <option value="LOCALES">LOCALES</option>
            <option value="CARRERAS">CARRERAS</option>
          </select>
        </div>

        <div>
          <button
            type="submit"
            disabled={saving}
            className="justi-btn-primary w-full py-1.5 font-bold"
          >
            {saving ? 'Creando...' : 'Guardar Operador'}
          </button>
        </div>
      </form>
    </div>
  );
};
