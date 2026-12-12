import { useCallback, useEffect, useRef, useState } from 'react';
import { MasterApi } from '../../../services/api';
import { AuditLogRecord, CompanyRecord } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';
import {
  getStoredCompanyId,
  subscribeCompanyChange,
} from '../../../utils/tenant-events';
import { useAfipConfig } from './useAfipConfig';
import { useMasterSecurity } from './useMasterSecurity';
import { useMasterWebhooks } from './useMasterWebhooks';
import { useMercadoPagoConfig } from './useMercadoPagoConfig';

export function useMasterDashboard(token: string) {
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('');
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [auditCompanyFilter, setAuditCompanyFilter] = useState<string>('');
  const [auditActionFilter, setAuditActionFilter] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const companiesRef = useRef<CompanyRecord[]>([]);
  const selectedCompanyIdRef = useRef<string>('');
  const reloadRef = useRef<() => Promise<void>>(async () => {});

  const triggerReload = useCallback(() => reloadRef.current(), []);

  const security = useMasterSecurity({
    token,
    onReload: triggerReload,
    setError,
    setSuccess,
  });

  const webhooks = useMasterWebhooks({
    token,
    selectedCompanyId,
    onReload: triggerReload,
    setError,
    setSuccess,
  });

  const mp = useMercadoPagoConfig({
    token,
    selectedCompanyId,
    setError,
    setSuccess,
  });

  const afip = useAfipConfig({
    token,
    selectedCompanyId,
    setError,
    setSuccess,
  });

  const { applySettings, setApiKeys } = security;
  const { setWebhooks } = webhooks;
  const { applyMpSettings, setMpTestResult } = mp;
  const { applyAfipSettings, setAfipTestResult } = afip;

  const loadMasterData = useCallback(
    async (targetCompanyId?: string) => {
      setLoading(true);
      setError(null);
      try {
        const [cfg, keys, logs, companiesList] = await Promise.all([
          MasterApi.getSettings(token),
          MasterApi.listApiKeys(token),
          MasterApi.listAuditLogs(token, {
            limit: 50,
            companyId: auditCompanyFilter || undefined,
            action: auditActionFilter || undefined,
          }),
          MasterApi.listCompanies(token).catch(() => []),
        ]);

        applySettings(cfg);
        setApiKeys(keys);
        setAuditLogs(logs);

        if (companiesList && companiesList.length > 0) {
          companiesRef.current = companiesList;
          setCompanies(companiesList);
        }

        const activeCompId =
          targetCompanyId ||
          selectedCompanyIdRef.current ||
          getStoredCompanyId() ||
          companiesList.find((c: CompanyRecord) => c.isDefault)?._id ||
          companiesList[0]?._id ||
          '';

        if (
          (!selectedCompanyIdRef.current && activeCompId) ||
          (targetCompanyId && targetCompanyId !== selectedCompanyIdRef.current)
        ) {
          selectedCompanyIdRef.current = activeCompId;
          setSelectedCompanyId(activeCompId);
        }

        const activeCompany = companiesList.find(
          (c: CompanyRecord) => c._id === activeCompId,
        );

        const [mpCfg, afipCfg, hooksList] = await Promise.all([
          MasterApi.getMercadoPagoSettings(
            token,
            activeCompId || undefined,
          ).catch((err: unknown) => {
            console.warn('Endpoint de Mercado Pago error:', err);
            return null;
          }),
          MasterApi.getAfipSettings(token, activeCompId || undefined).catch(
            (err: unknown) => {
              console.warn('Endpoint de AFIP error:', err);
              return null;
            },
          ),
          MasterApi.listWebhooks(token, activeCompId || undefined).catch(
            () => [],
          ),
        ]);

        applyMpSettings(mpCfg);
        applyAfipSettings(afipCfg, activeCompany?.cuit);
        setWebhooks(hooksList);
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'Error al cargar panel de Control Master.'),
        );
      } finally {
        setLoading(false);
      }
    },
    [
      token,
      auditCompanyFilter,
      auditActionFilter,
      applySettings,
      setApiKeys,
      setWebhooks,
      applyMpSettings,
      applyAfipSettings,
    ],
  );

  reloadRef.current = loadMasterData;

  const handleSelectCompanyForIntegrations = useCallback(
    async (companyId: string) => {
      selectedCompanyIdRef.current = companyId;
      setSelectedCompanyId(companyId);
      setLoading(true);
      setError(null);
      setSuccess(null);
      setMpTestResult(null);
      setAfipTestResult(null);
      try {
        const company = companiesRef.current.find((c) => c._id === companyId);
        const [mpCfg, afipCfg, hooksList] = await Promise.all([
          MasterApi.getMercadoPagoSettings(token, companyId),
          MasterApi.getAfipSettings(token, companyId),
          MasterApi.listWebhooks(token, companyId).catch(() => []),
        ]);
        applyMpSettings(mpCfg);
        applyAfipSettings(afipCfg, company?.cuit);
        setWebhooks(hooksList);
      } catch (err: unknown) {
        setError(
          getErrorMessage(
            err,
            'Error al cargar integraciones de la empresa seleccionada.',
          ),
        );
      } finally {
        setLoading(false);
      }
    },
    [
      token,
      applyMpSettings,
      applyAfipSettings,
      setMpTestResult,
      setAfipTestResult,
      setWebhooks,
    ],
  );

  const handleSelectCompanyRef = useRef(handleSelectCompanyForIntegrations);
  handleSelectCompanyRef.current = handleSelectCompanyForIntegrations;

  useEffect(() => {
    void loadMasterData();
  }, [loadMasterData]);

  useEffect(() => {
    return subscribeCompanyChange((compId) => {
      if (compId) {
        void handleSelectCompanyRef.current(compId);
      }
    });
  }, []);

  const handleRefresh = useCallback(() => {
    void loadMasterData();
  }, [loadMasterData]);

  return {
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
    loadMasterData,
    handleRefresh,
    handleSelectCompanyForIntegrations,
    security,
    webhooks,
    mp,
    afip,
  };
}
