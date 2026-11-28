import React, { useCallback, useEffect, useState } from 'react';
import { useMasterCompanies } from '../../../hooks/useMasterCompanies';
import { UsersApi } from '../../../services/api.service';
import {
  BranchType,
  UserRecord,
  UserRole,
} from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

export function useUsersManagement(
  token: string,
  currentUserRole: UserRole = 'ADMIN',
) {
  const isMaster = currentUserRole === 'MASTER';

  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Formulario nuevo usuario
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Exclude<UserRole, 'MASTER'>>('CASHIER');
  const [branch, setBranch] = useState<BranchType>('LOCALES');
  const [saving, setSaving] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('');

  const handleGlobalCompanyChanged = useCallback((compId: string) => {
    if (compId) {
      setSelectedCompanyId(compId);
    }
  }, []);

  const {
    companies,
    selectedCompanyId: companyFilter,
    setSelectedCompanyId: setCompanyFilter,
  } = useMasterCompanies({
    token,
    enabled: isMaster,
    onCompanyChanged: handleGlobalCompanyChanged,
  });

  useEffect(() => {
    if (!isMaster || selectedCompanyId || companies.length === 0) return;
    const def = companies.find((c) => c.isDefault) || companies[0];
    if (def) setSelectedCompanyId(def._id);
  }, [isMaster, selectedCompanyId, companies]);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await UsersApi.listUsers(
        token,
        isMaster && companyFilter ? companyFilter : undefined,
      );
      setUsers(
        isMaster
          ? list
          : list.filter((u) => u.role === 'CRM' || u.role === 'CASHIER'),
      );
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, 'Error al consultar operadores y sucursales.'),
      );
    } finally {
      setLoading(false);
    }
  }, [token, isMaster, companyFilter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await UsersApi.createUser(token, {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        branch,
        companyId: isMaster ? selectedCompanyId || null : undefined,
      });
      setSuccess(
        `Operador "${fullName.trim()}" (${role}) creado con sucursal asignada "${branch}".`,
      );
      setFullName('');
      setEmail('');
      setPassword('');
      await loadUsers();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'No se pudo crear el usuario.'));
    } finally {
      setSaving(false);
    }
  };

  const handleBranchChange = useCallback(
    async (userId: string, userName: string, newBranch: BranchType) => {
      setError(null);
      setSuccess(null);
      try {
        await UsersApi.assignBranch(token, userId, newBranch);
        setSuccess(
          `Sucursal de "${userName}" actualizada a "${newBranch}". El campo quedará fijo en su sesión.`,
        );
        await loadUsers();
      } catch (err: unknown) {
        setError(
          getErrorMessage(
            err,
            'No se pudo actualizar la sucursal del usuario.',
          ),
        );
      }
    },
    [token, loadUsers],
  );

  const handleToggleUserStatus = useCallback(
    async (userId: string, userName: string, currentActive: boolean) => {
      setError(null);
      setSuccess(null);
      try {
        await UsersApi.updateStatus(token, userId, !currentActive);
        setSuccess(
          !currentActive
            ? `Operador "${userName}" reactivado.`
            : `Operador "${userName}" desactivado y sesiones revocadas.`,
        );
        await loadUsers();
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'No se pudo cambiar el estado del usuario.'),
        );
      }
    },
    [token, loadUsers],
  );

  const handleResetUserPassword = useCallback(
    async (userId: string, userName: string) => {
      const nextPass = window.prompt(
        `Nueva contraseña para "${userName}" (mínimo 6 caracteres):`,
      );
      if (!nextPass) return;
      if (nextPass.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres.');
        return;
      }

      setError(null);
      setSuccess(null);
      try {
        await UsersApi.resetPassword(token, userId, nextPass);
        setSuccess(
          `Contraseña de "${userName}" actualizada. Deberá iniciar sesión nuevamente.`,
        );
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'No se pudo restablecer la contraseña.'),
        );
      }
    },
    [token],
  );

  const handleDeleteUser = useCallback(
    async (userId: string, userName: string, targetRole: UserRole) => {
      if (targetRole === 'MASTER') {
        setError('No se puede eliminar un usuario con rol MASTER.');
        return;
      }
      const confirmed = window.confirm(
        `¿Confirmas la eliminación permanente del operador "${userName}" (${targetRole})? Esta acción borrará su cuenta y no se puede deshacer.`,
      );
      if (!confirmed) return;

      setError(null);
      setSuccess(null);
      try {
        await UsersApi.deleteUser(token, userId);
        setSuccess(
          `Operador "${userName}" eliminado permanentemente del sistema.`,
        );
        await loadUsers();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al eliminar el usuario.'));
      }
    },
    [token, loadUsers],
  );

  return {
    isMaster,
    users,
    loading,
    error,
    success,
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
    saving,
    companies,
    selectedCompanyId,
    setSelectedCompanyId,
    companyFilter,
    setCompanyFilter,
    loadUsers,
    handleCreateUser,
    handleBranchChange,
    handleToggleUserStatus,
    handleResetUserPassword,
    handleDeleteUser,
  };
}
