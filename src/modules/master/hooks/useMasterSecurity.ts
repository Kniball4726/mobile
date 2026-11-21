import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MasterApi } from '../../../services/api';
import { ApiKeyRecord, GlobalSystemSettings } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

interface UseMasterSecurityOptions {
  token: string;
  onReload: () => Promise<void>;
  setError: (msg: string | null) => void;
  setSuccess: (msg: string | null) => void;
}

export function useMasterSecurity({
  token,
  onReload,
  setError,
  setSuccess,
}: UseMasterSecurityOptions) {
  const [settings, setSettings] = useState<GlobalSystemSettings | null>(null);
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>([]);

  // Formulario nueva API Key
  const [newKeyName, setNewKeyName] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'crm:write',
    'catalog:read',
  ]);
  const [createdPlaintextKey, setCreatedPlaintextKey] = useState<string | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  // Formulario Settings Globales
  const [maxDiscountInput, setMaxDiscountInput] = useState<number>(100);
  const [posPaused, setPosPaused] = useState<boolean>(false);
  const [crmPaused, setCrmPaused] = useState<boolean>(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const applySettings = useCallback((cfg: GlobalSystemSettings) => {
    setSettings(cfg);
    setMaxDiscountInput(cfg.maxCrmDiscountPercentage);
    setPosPaused(Boolean(cfg.maintenanceMode?.posPaused));
    setCrmPaused(Boolean(cfg.maintenanceMode?.crmPaused));
  }, []);

  const toggleScope = useCallback((scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope],
    );
  }, []);

  const handleCopyKey = useCallback(() => {
    if (!createdPlaintextKey) return;
    navigator.clipboard.writeText(createdPlaintextKey);
    setCopied(true);
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
  }, [createdPlaintextKey]);

  const handleSaveSettings = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);
      try {
        const updated = await MasterApi.updateSettings(token, {
          maxCrmDiscountPercentage: Number(maxDiscountInput),
          maintenanceMode: {
            posPaused,
            crmPaused,
            reason: posPaused || crmPaused ? 'Mantenimiento Preventivo' : null,
          },
        });
        setSettings(updated);
        setSuccess('Parámetros del sistema actualizados correctamente.');
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al guardar parámetros.'));
      }
    },
    [token, maxDiscountInput, posPaused, crmPaused, setError, setSuccess],
  );

  const handleKillSwitch = useCallback(async () => {
    if (
      !window.confirm(
        '¿CONFIRMA CIERRE FORZOSO DE TODAS LAS SESIONES MÓVILES EN LA EMPRESA?',
      )
    ) {
      return;
    }
    setError(null);
    setSuccess(null);
    try {
      const res = await MasterApi.revokeAllSessions(token);
      setSuccess(
        `Kill-Switch ejecutado: ${res.revokedUsersCount} sesiones revocadas.`,
      );
      await onReload();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al ejecutar Kill-Switch.'));
    }
  }, [token, onReload, setError, setSuccess]);

  const handleCreateKey = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);
      try {
        const res = await MasterApi.createApiKey(token, {
          name: newKeyName.trim(),
          scopes: selectedScopes,
        });
        if (res.apiKey) {
          setCreatedPlaintextKey(res.apiKey);
          setSuccess(
            'API Key creada. Copie la clave inmediatamente, no volverá a mostrarse.',
          );
        }
        setNewKeyName('');
        await onReload();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al generar clave API.'));
      }
    },
    [token, newKeyName, selectedScopes, onReload, setError, setSuccess],
  );

  const handleRevokeKey = useCallback(
    async (id: string) => {
      if (!window.confirm('¿Revocar inmediatamente el acceso de esta API Key?')) {
        return;
      }
      setError(null);
      setSuccess(null);
      try {
        await MasterApi.revokeApiKey(token, id);
        setSuccess('Clave API revocada exitosamente.');
        await onReload();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al revocar clave API.'));
      }
    },
    [token, onReload, setError, setSuccess],
  );

  return {
    settings,
    apiKeys,
    setApiKeys,
    applySettings,
    maxDiscountInput,
    setMaxDiscountInput,
    posPaused,
    setPosPaused,
    crmPaused,
    setCrmPaused,
    newKeyName,
    setNewKeyName,
    selectedScopes,
    toggleScope,
    createdPlaintextKey,
    copied,
    handleCopyKey,
    handleSaveSettings,
    handleKillSwitch,
    handleCreateKey,
    handleRevokeKey,
  };
}
