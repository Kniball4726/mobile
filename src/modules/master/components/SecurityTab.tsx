import React from 'react';
import {
  ApiKeyRecord,
  WebhookEventType,
  WebhookRecord,
} from '../../../types/domain.types';
import { ApiKeyCreateCard } from './ApiKeyCreateCard';
import { ApiKeysTable } from './ApiKeysTable';
import { SystemSettingsCard } from './SystemSettingsCard';
import { WebhooksManagerCard } from './WebhooksManagerCard';

interface SecurityTabProps {
  maxDiscountInput: number;
  setMaxDiscountInput: (val: number) => void;
  posPaused: boolean;
  setPosPaused: (val: boolean) => void;
  crmPaused: boolean;
  setCrmPaused: (val: boolean) => void;
  loading: boolean;
  onRefresh: () => void;
  onSaveSettings: (e: React.FormEvent) => void;
  onKillSwitch: () => void;
  newKeyName: string;
  setNewKeyName: (val: string) => void;
  selectedScopes: string[];
  toggleScope: (scope: string) => void;
  createdPlaintextKey: string | null;
  copied: boolean;
  onCopyKey: () => void;
  onCreateKey: (e: React.FormEvent) => void;
  apiKeys: ApiKeyRecord[];
  onRevokeKey: (id: string) => void;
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

export const SecurityTab: React.FC<SecurityTabProps> = ({
  maxDiscountInput,
  setMaxDiscountInput,
  posPaused,
  setPosPaused,
  crmPaused,
  setCrmPaused,
  loading,
  onRefresh,
  onSaveSettings,
  onKillSwitch,
  newKeyName,
  setNewKeyName,
  selectedScopes,
  toggleScope,
  createdPlaintextKey,
  copied,
  onCopyKey,
  onCreateKey,
  apiKeys,
  onRevokeKey,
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
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 1. Configuración Global & Kill-Switch */}
        <SystemSettingsCard
          maxDiscountInput={maxDiscountInput}
          setMaxDiscountInput={setMaxDiscountInput}
          posPaused={posPaused}
          setPosPaused={setPosPaused}
          crmPaused={crmPaused}
          setCrmPaused={setCrmPaused}
          loading={loading}
          onRefresh={onRefresh}
          onSave={onSaveSettings}
          onKillSwitch={onKillSwitch}
        />

        {/* 2. Generador de API Keys Externas */}
        <ApiKeyCreateCard
          newKeyName={newKeyName}
          setNewKeyName={setNewKeyName}
          selectedScopes={selectedScopes}
          toggleScope={toggleScope}
          createdPlaintextKey={createdPlaintextKey}
          copied={copied}
          onCopyKey={onCopyKey}
          onSubmit={onCreateKey}
        />
      </div>

      {/* 3. Tabla de API Keys Registradas */}
      <ApiKeysTable apiKeys={apiKeys} onRevokeKey={onRevokeKey} />

      {/* 4. Gestión de Webhooks salientes */}
      <WebhooksManagerCard
        webhooks={webhooks}
        newWebhookName={newWebhookName}
        setNewWebhookName={setNewWebhookName}
        newWebhookUrl={newWebhookUrl}
        setNewWebhookUrl={setNewWebhookUrl}
        selectedWebhookEvents={selectedWebhookEvents}
        toggleWebhookEvent={toggleWebhookEvent}
        createdWebhookSecret={createdWebhookSecret}
        webhookCopied={webhookCopied}
        onCopyWebhookSecret={onCopyWebhookSecret}
        onCreateWebhook={onCreateWebhook}
        onTestWebhook={onTestWebhook}
        testingWebhookId={testingWebhookId}
        onDeleteWebhook={onDeleteWebhook}
      />
    </div>
  );
};
