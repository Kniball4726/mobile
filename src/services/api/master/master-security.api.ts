import {
  ApiKeyRecord,
  AuditLogRecord,
  WebhookEventType,
  WebhookRecord,
  WebhookTestResult,
} from '../../../types/domain.types';
import { request } from '../client';

export const MasterSecurityApi = {
  listApiKeys(token: string): Promise<ApiKeyRecord[]> {
    return request<ApiKeyRecord[]>('/master/api-keys', { method: 'GET' }, token);
  },

  createApiKey(
    token: string,
    payload: { name: string; scopes: string[]; expiresInDays?: number | null },
  ): Promise<ApiKeyRecord & { warning?: string }> {
    return request(
      '/master/api-keys',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  revokeApiKey(token: string, id: string): Promise<ApiKeyRecord> {
    return request<ApiKeyRecord>(
      `/master/api-keys/${encodeURIComponent(id)}/revoke`,
      {
        method: 'PATCH',
        body: JSON.stringify({}),
      },
      token,
    );
  },

  revokeAllSessions(
    token: string,
  ): Promise<{ revokedUsersCount: number; executedAt: string }> {
    return request(
      '/master/security/revoke-all-sessions',
      {
        method: 'POST',
        body: JSON.stringify({}),
      },
      token,
    );
  },

  listAuditLogs(
    token: string,
    options?: { limit?: number; companyId?: string; action?: string },
  ): Promise<AuditLogRecord[]> {
    const params = new URLSearchParams();
    params.set('limit', String(options?.limit ?? 50));
    if (options?.companyId) params.set('companyId', options.companyId);
    if (options?.action?.trim()) params.set('action', options.action.trim());
    return request<AuditLogRecord[]>(
      `/master/audit-logs?${params.toString()}`,
      { method: 'GET' },
      token,
    );
  },

  listWebhooks(token: string, companyId?: string): Promise<WebhookRecord[]> {
    const qs = companyId ? `?companyId=${encodeURIComponent(companyId)}` : '';
    return request<WebhookRecord[]>(
      `/master/webhooks${qs}`,
      { method: 'GET' },
      token,
    );
  },

  createWebhook(
    token: string,
    payload: {
      name: string;
      targetUrl: string;
      events: WebhookEventType[];
      companyId?: string | null;
    },
  ): Promise<WebhookRecord> {
    return request<WebhookRecord>(
      '/master/webhooks',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  deleteWebhook(
    token: string,
    id: string,
  ): Promise<{ deleted: boolean; id: string }> {
    return request<{ deleted: boolean; id: string }>(
      `/master/webhooks/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      token,
    );
  },

  testWebhook(token: string, id: string): Promise<WebhookTestResult> {
    return request<WebhookTestResult>(
      `/master/webhooks/${encodeURIComponent(id)}/test`,
      { method: 'POST', body: JSON.stringify({}) },
      token,
    );
  },
};
