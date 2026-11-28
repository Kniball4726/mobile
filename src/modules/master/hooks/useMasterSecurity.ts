import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MasterApi } from '../../../services/api';
import {
  ApiKeyRecord,
  GlobalSystemSettings,
  WebhookEventType,
  WebhookRecord,
} from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

interface UseMasterSecurityOptions {
  token: string;
  selectedCompanyId?: string;
  onReload: () => Promise<void>;
  setError: (msg: string | null) => void;
  setSuccess: (msg: string | null) => void;
}

export function useMasterSecurity({
  token,
  selectedCompanyId,
  onReload,
  setError,
  setSuccess,
}: UseMasterSecurityOptions) {
  const [settings, setSettings] = useState<GlobalSystemSettings | null>(null);
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookRecord[]>([]);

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

  // Formulario nuevo Webhook
  const [newWebhookName, setNewWebhookName] = useState('');
  const [newWebhookUrl, setNewWebhookUrl] = useState('');
  const [selectedWebhookEvents, setSelectedWebhookEvents] = useState<
    WebhookEventType[]
  >(['sale.completed', 'sale.cancelled']);
  const [createdWebhookSecret, setCreatedWebhookSecret] = useState<
    string | null
  >(null);
  const [webhookCopied, setWebhookCopied] = useState(false);
  const [testingWebhookId, setTestingWebhookId] = useState<string | null>(null);

  // Formulario Settings Globales
  const [maxDiscountInput, setMaxDiscountInput] = useState<number>(100);
  const [posPaused, setPosPaused] = useState<boolean>(false);
  const [crmPaused, setCrmPaused] = useState<boolean>(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const webhookCopyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      if (webhookCopyTimeoutRef.current) {
        clearTimeout(webhookCopyTimeoutRef.current);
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

  const toggleWebhookEvent = useCallback((ev: WebhookEventType) => {
    setSelectedWebhookEvents((prev) =>
      prev.includes(ev) ? prev.filter((item) => item !== ev) : [...prev, ev],
    );
  }, []);

  const handleCopyWebhookSecret = useCallback(() => {
    if (!createdWebhookSecret) return;
    navigator.clipboard.writeText(createdWebhookSecret);
    setWebhookCopied(true);
    if (webhookCopyTimeoutRef.current) {
      clearTimeout(webhookCopyTimeoutRef.current);
    }
    webhookCopyTimeoutRef.current = setTimeout(
      () => setWebhookCopied(false),
      2000,
    );
  }, [createdWebhookSecret]);

  const handleCreateWebhook = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);
      try {
        const res = await MasterApi.createWebhook(token, {
          name: newWebhookName.trim(),
          targetUrl: newWebhookUrl.trim(),
          events: selectedWebhookEvents,
          companyId: selectedCompanyId || null,
        });
        if (res.signingSecret) {
          setCreatedWebhookSecret(res.signingSecret);
        }
        setNewWebhookName('');
        setNewWebhookUrl('');
        setSuccess(
          'Webhook registrado correctamente. Copie el Signing Secret (se mostrará enmascarado al recargar).',
        );
        await onReload();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al registrar webhook.'));
      }
    },
    [
      token,
      newWebhookName,
      newWebhookUrl,
      selectedWebhookEvents,
      selectedCompanyId,
      onReload,
      setError,
      setSuccess,
    ],
  );

  const handleDeleteWebhook = useCallback(
    async (id: string) => {
      if (!window.confirm('¿Eliminar permanentemente este webhook?')) {
        return;
      }
      setError(null);
      setSuccess(null);
      try {
        await MasterApi.deleteWebhook(token, id);
        setCreatedWebhookSecret(null);
        setSuccess('Webhook eliminado exitosamente.');
        await onReload();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al eliminar webhook.'));
      }
    },
    [token, onReload, setError, setSuccess],
  );

  const handleTestWebhook = useCallback(
    async (id: string) => {
      setError(null);
      setSuccess(null);
      setTestingWebhookId(id);
      try {
        const res = await MasterApi.testWebhook(token, id);
        if (res.delivered) {
          setSuccess(
            `Webhook respondió correctamente (HTTP ${res.statusCode ?? 200} en ${res.latencyMs} ms).`,
          );
        } else {
          setError(
            `Prueba de webhook fallida (${res.error || `HTTP ${res.statusCode ?? 'N/A'}`}, ${res.latencyMs} ms).`,
          );
        }
        await onReload();
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al probar el webhook.'));
      } finally {
        setTestingWebhookId(null);
      }
    },
    [token, onReload, setError, setSuccess],
  );

  return {
    settings,
    apiKeys,
    setApiKeys,
    webhooks,
    setWebhooks,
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
    newWebhookName,
    setNewWebhookName,
    newWebhookUrl,
    setNewWebhookUrl,
    selectedWebhookEvents,
    toggleWebhookEvent,
    createdWebhookSecret,
    webhookCopied,
    handleCopyWebhookSecret,
    handleCreateWebhook,
    handleDeleteWebhook,
    testingWebhookId,
    handleTestWebhook,
  };
}
