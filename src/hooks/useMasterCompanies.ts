import { useCallback, useEffect, useState } from 'react';
import { MasterApi } from '../services/api/master.api';
import { CompanyRecord } from '../types/domain.types';
import { getStoredCompanyId, setActiveCompanyId, subscribeCompanyChange } from '../utils/tenant-events';
import { getErrorMessage } from '../utils/error-handler';

interface UseMasterCompaniesOptions {
  token?: string;
  enabled: boolean;
  onCompanyChanged?: (companyId: string) => void;
}

export function useMasterCompanies({
  token,
  enabled,
  onCompanyChanged,
}: UseMasterCompaniesOptions) {
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(() =>
    getStoredCompanyId(),
  );
  const [loading, setLoading] = useState(enabled && Boolean(token));
  const [error, setError] = useState<string | null>(null);

  const reloadCompanies = useCallback(async () => {
    if (!enabled || !token) return [];
    try {
      setLoading(true);
      setError(null);
      const data = await MasterApi.listCompanies(token);
      const list = Array.isArray(data) ? data : [];
      setCompanies(list);
      return list;
    } catch (err) {
      setError(getErrorMessage(err, 'Error al cargar la lista de empresas.'));
      return [];
    } finally {
      setLoading(false);
    }
  }, [enabled, token]);

  useEffect(() => {
    if (enabled && token) {
      void reloadCompanies();
    }
  }, [enabled, token, reloadCompanies]);

  useEffect(() => {
    if (!enabled) return;
    return subscribeCompanyChange((companyId) => {
      setSelectedCompanyId(companyId);
      onCompanyChanged?.(companyId);
    });
  }, [enabled, onCompanyChanged]);

  const selectCompany = useCallback((companyId: string) => {
    setSelectedCompanyId(companyId);
    setActiveCompanyId(companyId);
  }, []);

  return {
    companies,
    setCompanies,
    selectedCompanyId,
    setSelectedCompanyId,
    selectCompany,
    reloadCompanies,
    loading,
    error,
  };
}
