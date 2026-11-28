import React, { useState } from 'react';
import { KeyRound, X } from 'lucide-react';
import { AuthApi } from '../../services/api/auth.api';
import { getErrorMessage } from '../../utils/error-handler';

interface ChangePasswordModalProps {
  isOpen: boolean;
  token?: string;
  userEmail: string;
  onTokensUpdated?: (tokens: {
    accessToken: string;
    refreshToken: string;
  }) => void;
  onClose: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  token,
  userEmail,
  onTokensUpdated,
  onClose,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setError(null);
    setSuccess(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setError(null);
    setSuccess(null);

    if (newPassword.length < 8) {
      setError('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('La confirmación no coincide con la nueva contraseña.');
      return;
    }

    setSaving(true);
    try {
      const res = await AuthApi.changePassword(
        token,
        currentPassword,
        newPassword,
      );
      onTokensUpdated?.({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccess(
        'Contraseña actualizada y otras sesiones anteriores cerradas.',
      );
    } catch (err) {
      setError(getErrorMessage(err, 'No se pudo actualizar la contraseña.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-lg border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="bg-[#1B5E91] text-white px-4 py-3 flex items-center justify-between text-xs font-bold">
          <span className="flex items-center gap-2">
            <KeyRound className="h-4 w-4" />
            Cambiar Mi Contraseña
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3 text-xs">
          <div className="text-[11px] text-slate-600 dark:text-slate-300">
            Cuenta: <strong>{userEmail}</strong>
          </div>

          {error && <div className="justi-alert-error">{error}</div>}
          {success && <div className="justi-alert-success">{success}</div>}

          <label className="block space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Contraseña actual
            </span>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="justi-input w-full"
              autoComplete="current-password"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Nueva contraseña (mín. 8 caracteres)
            </span>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="justi-input w-full"
              autoComplete="new-password"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              Confirmar nueva contraseña
            </span>
            <input
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="justi-input w-full"
              autoComplete="new-password"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded border border-slate-300 dark:border-slate-600 px-3 py-1.5 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cerrar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="justi-btn-primary px-4 py-1.5 font-bold disabled:opacity-50"
            >
              {saving ? 'Guardando...' : 'Actualizar Contraseña'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
