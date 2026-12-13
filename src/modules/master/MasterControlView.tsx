import React, { useState } from 'react';
import { JustiFooter } from '../../components/JustiFooter';
import { ActiveScreen, MasterTab } from '../../types/domain.types';
import { setActiveCompanyId } from '../../utils/tenant-events';
import { AuditTab } from './components/AuditTab';
import { CompaniesTab } from './components/CompaniesTab';
import { IntegrationsTab } from './components/IntegrationsTab';
import { MasterTabsBar } from './components/MasterTabsBar';
import { SecurityTab } from './components/SecurityTab';
import { useMasterDashboard } from './hooks/useMasterDashboard';

interface MasterControlViewProps {
  token: string;
  onNavigate: (screen: ActiveScreen) => void;
  activeTab?: MasterTab;
  onChangeTab?: (tab: MasterTab) => void;
}

export const MasterControlView: React.FC<MasterControlViewProps> = ({
  token,
  onNavigate,
  activeTab,
  onChangeTab,
}) => {
  const [internalTab, setInternalTab] = useState<MasterTab>('EMPRESAS');
  const currentTab = activeTab ?? internalTab;

  const handleTabChange = (tab: MasterTab) => {
    if (onChangeTab) {
      onChangeTab(tab);
    } else {
      setInternalTab(tab);
    }
  };

  const {
    companies,
    selectedCompanyId,
    auditLogs,
    auditCompanyFilter,
    setAuditCompanyFilter,
    auditActionFilter,
    setAuditActionFilter,
    loading,
    error,
    success,
    handleRefresh,
    handleSelectCompanyForIntegrations,
    security,
    webhooks,
    mp,
    afip,
  } = useMasterDashboard(token);

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-16 sm:pb-4 transition-colors">
      <h1 className="justi-title-strip">
        Control Master &amp; Integraciones Externas
      </h1>

      <MasterTabsBar
        currentTab={currentTab}
        auditLogsCount={auditLogs.length}
        onChangeTab={handleTabChange}
      />

      <div className="p-3 sm:p-4 space-y-4 flex-1 max-w-[1440px] w-full mx-auto">
        {error && <div className="justi-alert-error">{error}</div>}
        {success && <div className="justi-alert-success">{success}</div>}

        {/* 1. PESTAÑA: EMPRESAS & MARCA */}
        {currentTab === 'EMPRESAS' && (
          <CompaniesTab
            token={token}
            onConfigureCompany={(companyId) => {
              setActiveCompanyId(companyId);
              onNavigate('MASTER_COMPANY_SETTINGS');
            }}
          />
        )}

        {/* 2. PESTAÑA: INTEGRACIONES EXTERNAS */}
        {currentTab === 'INTEGRACIONES' && (
          <IntegrationsTab
            companies={companies}
            selectedCompanyId={selectedCompanyId}
            onSelectCompany={handleSelectCompanyForIntegrations}
            mpSettings={mp.mpSettings}
            mpEnabled={mp.mpEnabled}
            setMpEnabled={mp.setMpEnabled}
            mpSandbox={mp.mpSandbox}
            setMpSandbox={mp.setMpSandbox}
            mpPublicKey={mp.mpPublicKey}
            setMpPublicKey={mp.setMpPublicKey}
            mpAccessToken={mp.mpAccessToken}
            setMpAccessToken={mp.setMpAccessToken}
            mpWebhookSecret={mp.mpWebhookSecret}
            setMpWebhookSecret={mp.setMpWebhookSecret}
            mpPosId={mp.mpPosId}
            setMpPosId={mp.setMpPosId}
            showMpToken={mp.showMpToken}
            setShowMpToken={mp.setShowMpToken}
            testingMp={mp.testingMp}
            savingMp={mp.savingMp}
            mpTestResult={mp.mpTestResult}
            onTestMpConnection={mp.handleTestMpConnection}
            onSaveMp={mp.handleSaveMp}
            afipSettings={afip.afipSettings}
            afipEnabled={afip.afipEnabled}
            setAfipEnabled={afip.setAfipEnabled}
            afipProduction={afip.afipProduction}
            setAfipProduction={afip.setAfipProduction}
            afipCuit={afip.afipCuit}
            setAfipCuit={afip.setAfipCuit}
            afipPuntoVenta={afip.afipPuntoVenta}
            setAfipPuntoVenta={afip.setAfipPuntoVenta}
            afipCert={afip.afipCert}
            setAfipCert={afip.setAfipCert}
            afipPrivateKey={afip.afipPrivateKey}
            setAfipPrivateKey={afip.setAfipPrivateKey}
            afipDefaultConcepto={afip.afipDefaultConcepto}
            setAfipDefaultConcepto={afip.setAfipDefaultConcepto}
            afipDefaultCbteTipo={afip.afipDefaultCbteTipo}
            setAfipDefaultCbteTipo={afip.setAfipDefaultCbteTipo}
            showAfipKey={afip.showAfipKey}
            setShowAfipKey={afip.setShowAfipKey}
            testingAfip={afip.testingAfip}
            savingAfip={afip.savingAfip}
            afipTestResult={afip.afipTestResult}
            onTestAfipConnection={afip.handleTestAfipConnection}
            onSaveAfip={afip.handleSaveAfip}
          />
        )}

        {/* 3. PESTAÑA: SEGURIDAD & APIS */}
        {currentTab === 'SEGURIDAD' && (
          <SecurityTab
            maxDiscountInput={security.maxDiscountInput}
            setMaxDiscountInput={security.setMaxDiscountInput}
            posPaused={security.posPaused}
            setPosPaused={security.setPosPaused}
            crmPaused={security.crmPaused}
            setCrmPaused={security.setCrmPaused}
            loading={loading}
            onRefresh={handleRefresh}
            onSaveSettings={security.handleSaveSettings}
            onKillSwitch={security.handleKillSwitch}
            newKeyName={security.newKeyName}
            setNewKeyName={security.setNewKeyName}
            selectedScopes={security.selectedScopes}
            toggleScope={security.toggleScope}
            createdPlaintextKey={security.createdPlaintextKey}
            copied={security.copied}
            onCopyKey={security.handleCopyKey}
            onCreateKey={security.handleCreateKey}
            apiKeys={security.apiKeys}
            onRevokeKey={security.handleRevokeKey}
            webhooks={webhooks.webhooks}
            newWebhookName={webhooks.newWebhookName}
            setNewWebhookName={webhooks.setNewWebhookName}
            newWebhookUrl={webhooks.newWebhookUrl}
            setNewWebhookUrl={webhooks.setNewWebhookUrl}
            selectedWebhookEvents={webhooks.selectedWebhookEvents}
            toggleWebhookEvent={webhooks.toggleWebhookEvent}
            createdWebhookSecret={webhooks.createdWebhookSecret}
            webhookCopied={webhooks.webhookCopied}
            onCopyWebhookSecret={webhooks.handleCopyWebhookSecret}
            onCreateWebhook={webhooks.handleCreateWebhook}
            onTestWebhook={webhooks.handleTestWebhook}
            testingWebhookId={webhooks.testingWebhookId}
            onDeleteWebhook={webhooks.handleDeleteWebhook}
          />
        )}

        {/* 4. PESTAÑA: AUDITORÍA GLOBAL */}
        {currentTab === 'AUDITORIA' && (
          <AuditTab
            auditLogs={auditLogs}
            companies={companies}
            companyFilter={auditCompanyFilter}
            onCompanyFilterChange={setAuditCompanyFilter}
            actionFilter={auditActionFilter}
            onActionFilterChange={setAuditActionFilter}
            loading={loading}
            onRefresh={handleRefresh}
          />
        )}

        <JustiFooter className="mt-8" />
      </div>
    </div>
  );
};
