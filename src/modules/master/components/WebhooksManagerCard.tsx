import React from 'react';
import { Check, Copy, Send, Trash2, Webhook } from 'lucide-react';
import { WebhookEventType, WebhookRecord } from '../../../types/domain.types';

interface WebhooksManagerCardProps {
  webhooks: WebhookRecord[];
  newWebhookName: string;
  setNewWebhookName: (val: string) => void;
  newWebhookUrl: string;
  setNewWebhookUrl: (val: string) => void;
  selectedWebhookEvents: WebhookEventType[];
  toggleWebhookEvent: (ev: WebhookEventType) => void;
  createdWebhookSecret: string | null;
  webhookCopied: boolean;
  onCopyWebhookSecret: () => void;
  onCreateWebhook: (e: React.FormEvent) => void;
  onTestWebhook: (id: string) => void;
  testingWebhookId: string | null;
  onDeleteWebhook: (id: string) => void;
}

const WEBHOOK_EVENTS: { value: WebhookEventType; label: string }[] = [
  { value: 'sale.completed', label: 'sale.completed' },
  { value: 'sale.cancelled', label: 'sale.cancelled' },
  { value: 'customer.discount_assigned', label: 'customer.discount_assigned' },
];

export const WebhooksManagerCard: React.FC<WebhooksManagerCardProps> = ({
  webhooks,
  newWebhookName,
  setNewWebhookName,
  newWebhookUrl,
  setNewWebhookUrl,
  selectedWebhookEvents,
  toggleWebhookEvent,
  createdWebhookSecret,
  webhookCopied,
  onCopyWebhookSecret,
  onCreateWebhook,
  onTestWebhook,
  testingWebhookId,
  onDeleteWebhook,
}) => {
  return (
    <div className="border border-[#80AED8] bg-[#E8F2FC] dark:bg-slate-800/70">
      <div className="justi-section-header flex items-center gap-1.5">
        <Webhook className="h-4 w-4" />
        <span>Webhooks en Tiempo Real (HMAC-SHA256)</span>
      </div>

      <div className="p-3 space-y-3 text-xs">
        <form onSubmit={onCreateWebhook} className="space-y-2.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div>
              <label className="block font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
                Nombre del Webhook:
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={newWebhookName}
                onChange={(e) => setNewWebhookName(e.target.value)}
                placeholder="Ej: Notificador ERP Ventas"
                className="justi-input w-full"
              />
            </div>

            <div>
              <label className="block font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
                URL Destino (HTTPS):
              </label>
              <input
                type="url"
                required
                value={newWebhookUrl}
                onChange={(e) => setNewWebhookUrl(e.target.value)}
                placeholder="https://api.miempresa.com/webhooks/justi"
                className="justi-input w-full"
              />
            </div>
          </div>

          <div>
            <span className="block font-bold text-[#1B5E91] dark:text-sky-300 mb-1">
              Eventos Suscritos:
            </span>
            <div className="flex flex-wrap gap-2">
              {WEBHOOK_EVENTS.map((ev) => (
                <label
                  key={ev.value}
                  className="inline-flex items-center gap-1.5 rounded border border-[#9CC2E5] bg-white dark:bg-slate-900 px-2 py-1 text-[11px] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedWebhookEvents.includes(ev.value)}
                    onChange={() => toggleWebhookEvent(ev.value)}
                  />
                  <span className="font-mono">{ev.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={selectedWebhookEvents.length === 0}
            className="justi-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Registrar Webhook
          </button>

          {createdWebhookSecret && (
            <div className="rounded border border-emerald-500 bg-emerald-50 p-2.5 text-xs">
              <p className="font-bold text-emerald-900 mb-1">
                Copie el Signing Secret ahora (verificación firma{' '}
                <code>X-Justi-Signature</code>):
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 overflow-x-auto rounded bg-white p-1.5 font-mono text-[11px] border border-emerald-300">
                  {createdWebhookSecret}
                </code>
                <button
                  type="button"
                  onClick={onCopyWebhookSecret}
                  className="justi-btn-primary"
                  title="Copiar Signing Secret"
                >
                  {webhookCopied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="border border-[#80AED8] bg-white dark:bg-slate-900 overflow-x-auto">
          <table className="w-full border-collapse text-xs text-left">
            <thead>
              <tr className="bg-[#DCEAF7] text-[#1B5E91] border-b border-[#80AED8]">
                <th className="py-1.5 px-2">Nombre</th>
                <th className="py-1.5 px-2">URL Destino</th>
                <th className="py-1.5 px-2">Eventos</th>
                <th className="py-1.5 px-2">Último Envío</th>
                <th className="py-1.5 px-2">Secret</th>
                <th className="py-1.5 px-2 text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              {webhooks.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-4 text-center text-slate-500 italic text-xs"
                  >
                    No hay webhooks configurados para la empresa activa.
                  </td>
                </tr>
              ) : (
                webhooks.map((hook, idx) => {
                  const isOk =
                    typeof hook.lastStatusCode === 'number' &&
                    hook.lastStatusCode >= 200 &&
                    hook.lastStatusCode < 300;
                  const isTesting = testingWebhookId === hook._id;
                  return (
                    <tr
                      key={hook._id}
                      className={`border-b border-slate-200 ${
                        idx % 2 === 0
                          ? 'justi-table-row-even'
                          : 'justi-table-row-odd'
                      }`}
                    >
                      <td className="py-1.5 px-2 font-bold">{hook.name}</td>
                      <td className="py-1.5 px-2 font-mono text-[11px] break-all">
                        {hook.targetUrl}
                      </td>
                      <td className="py-1.5 px-2 font-mono text-[11px]">
                        {hook.events.join(', ')}
                      </td>
                      <td className="py-1.5 px-2 text-[11px]">
                        {hook.lastTriggeredAt ? (
                          <div className="space-y-0.5">
                            <span
                              title={hook.lastError || undefined}
                              className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                isOk
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                  : 'bg-red-100 text-red-800 border border-red-300'
                              }`}
                            >
                              {hook.lastStatusCode
                                ? `HTTP ${hook.lastStatusCode}`
                                : 'ERROR'}
                            </span>
                            <div className="text-[10px] text-slate-500">
                              {new Date(hook.lastTriggeredAt).toLocaleString(
                                'es-AR',
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">
                            Sin envíos
                          </span>
                        )}
                      </td>
                      <td className="py-1.5 px-2 font-mono text-[11px] text-slate-600">
                        {hook.signingSecret}
                      </td>
                      <td className="py-1.5 px-2 text-center">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={isTesting}
                            onClick={() => onTestWebhook(hook._id)}
                            className="justi-btn-primary inline-flex items-center gap-1 py-0.5 px-2 text-[11px] disabled:opacity-50"
                          >
                            <Send className="h-3 w-3" />
                            {isTesting ? 'Probando...' : 'Probar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteWebhook(hook._id)}
                            className="inline-flex items-center gap-1 rounded border border-red-300 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                          >
                            <Trash2 className="h-3 w-3" />
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
