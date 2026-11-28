import React from 'react';
import { Filter } from 'lucide-react';
import { JustiFooter } from '../../components/JustiFooter';
import { UserRole } from '../../types/domain.types';
import { UserCreateForm } from './components/UserCreateForm';
import { UsersTable } from './components/UsersTable';
import { useUsersManagement } from './hooks/useUsersManagement';

interface UsuariosViewProps {
  token: string;
  currentUserRole?: UserRole;
}

export const UsuariosView: React.FC<UsuariosViewProps> = ({
  token,
  currentUserRole = 'ADMIN',
}) => {
  const mgmt = useUsersManagement(token, currentUserRole);

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] pb-24 sm:pb-0">
      <div className="justi-title-strip">
        Operadores y Asignación de Sucursal (LOCALES / CARRERAS)
      </div>

      <div className="p-3 sm:p-4 space-y-4 flex-1 max-w-[1440px] w-full mx-auto">
        {mgmt.error && <div className="justi-alert-error">{mgmt.error}</div>}
        {mgmt.success && (
          <div className="justi-alert-success">{mgmt.success}</div>
        )}

        <UserCreateForm
          isMaster={mgmt.isMaster}
          loading={mgmt.loading}
          saving={mgmt.saving}
          fullName={mgmt.fullName}
          setFullName={mgmt.setFullName}
          email={mgmt.email}
          setEmail={mgmt.setEmail}
          password={mgmt.password}
          setPassword={mgmt.setPassword}
          role={mgmt.role}
          setRole={mgmt.setRole}
          branch={mgmt.branch}
          setBranch={mgmt.setBranch}
          companies={mgmt.companies}
          selectedCompanyId={mgmt.selectedCompanyId}
          setSelectedCompanyId={mgmt.setSelectedCompanyId}
          onRefresh={mgmt.loadUsers}
          onSubmit={mgmt.handleCreateUser}
        />

        {mgmt.isMaster && mgmt.companies.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 bg-white border border-[#80AED8] rounded text-xs shadow-sm">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#1B5E91]" />
              <span className="font-bold text-slate-800">
                Filtrar Operadores por Empresa (Tenant):
              </span>
            </div>
            <select
              value={mgmt.companyFilter}
              onChange={(e) => mgmt.setCompanyFilter(e.target.value)}
              className="justi-select py-1 px-3 text-xs font-bold w-full sm:w-auto text-[#1B5E91]"
            >
              <option value="">
                Todas las Empresas ({mgmt.companies.length})
              </option>
              {mgmt.companies.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} {c.isDefault ? '(Predeterminada)' : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        <UsersTable
          users={mgmt.users}
          isMaster={mgmt.isMaster}
          onBranchChange={mgmt.handleBranchChange}
          onToggleStatus={mgmt.handleToggleUserStatus}
          onResetPassword={mgmt.handleResetUserPassword}
          onDeleteUser={mgmt.handleDeleteUser}
        />

        <JustiFooter className="mt-8" />
      </div>
    </div>
  );
};
