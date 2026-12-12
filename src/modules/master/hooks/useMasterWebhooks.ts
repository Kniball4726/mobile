import { useCallback, useEffect, useRef, useState } from 'react';
import { MasterApi } from '../../../services/api';
import { WebhookEventType, WebhookRecord } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

interface UseMasterWebhooksOptions {
  token: string;
  selectedCompanyId?: string;
  onReload: () => Promise<void>;
  setError: (msg: string | null) => void;
  setSuccess: (msg: string | null) => void;
}

export function useMasterWebhooks({
  token,
  selectedCompanyId,
  onReload,
  setError,
  setSuccess,
}: UseMasterWebhooksOptions) {
  const [webhooks, setWebhooks] = useState<WebhookRecord[]>([]);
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

  const webhookCopyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  useEffect(
    () => () => {
      if (webhookCopyTimeoutRef.current) {
        clearTimeout(webhookCopyTimeoutRef.current);
      }
    },
    [],
  );

  const toggleWebhookEvent = useCallback((event: WebhookEventType) => {
    setSelectedWebhookEvents((previous) =>
      previous.includes(event)
        ? previous.filter((item) => item !== event)
        : [...previous, event],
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
    async (event: React.FormEvent) => {
      event.preventDefault();
      setError(null);
      setSuccess(null);
      try {
        const result = await MasterApi.createWebhook(token, {
          name: newWebhookName.trim(),
          targetUrl: newWebhookUrl.trim(),
          events: selectedWebhookEvents,
          companyId: selectedCompanyId || null,
        });
        if (result.signingSecret) {
          setCreatedWebhookSecret(result.signingSecret);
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
        const result = await MasterApi.testWebhook(token, id);
        if (result.delivered) {
          setSuccess(
            `Webhook respondió correctamente (HTTP ${result.statusCode ?? 200} en ${result.latencyMs} ms).`,
          );
        } else {
          setError(
            `Prueba de webhook fallida (${result.error || `HTTP ${result.statusCode ?? 'N/A'}`}, ${result.latencyMs} ms).`,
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
    webhooks,
    setWebhooks,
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
