import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import { PublicApi } from '../services/api';
import { PublicBrandingInfo } from '../types/domain.types';
import {
  getStoredCompanyId,
  subscribeCompanyChange,
} from '../utils/tenant-events';

export const DEFAULT_BRANDING: PublicBrandingInfo = {
  companyId: 'default',
  companyName: 'JustiMobile POS',
  legalName: 'Empresa Matriz S.A.',
  cuit: '30-71234567-9',
  slogan: 'PLATAFORMA SAAS MULTI-TENANT',
  logoUrl: '/justi-logo.svg',
  bannerUrl: '/justi-logo.svg',
  primaryColor: '#1B5E91',
  customSvg: null,
  status: 'ACTIVE',
};

interface BrandingContextValue {
  branding: PublicBrandingInfo;
  loading: boolean;
  setBranding: React.Dispatch<React.SetStateAction<PublicBrandingInfo>>;
  reloadBranding: (companyId?: string) => Promise<void>;
}

const BrandingContext = createContext<BrandingContextValue>({
  branding: DEFAULT_BRANDING,
  loading: false,
  setBranding: () => {},
  reloadBranding: async () => {},
});

export const BrandingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [branding, setBranding] = useState<PublicBrandingInfo>(() => {
    try {
      const cached = localStorage.getItem('justi_branding_cache');
      if (cached) {
        return { ...DEFAULT_BRANDING, ...JSON.parse(cached) };
      }
    } catch {}
    return DEFAULT_BRANDING;
  });
  const [loading, setLoading] = useState(false);

  const reloadBranding = useCallback(async (companyId?: string) => {
    const resolvedCompanyId = companyId ?? (getStoredCompanyId() || undefined);
    try {
      setLoading(true);
      const data = await PublicApi.getBranding(resolvedCompanyId);
      if (data && data.companyName) {
        setBranding(data);
        try {
          localStorage.setItem('justi_branding_cache', JSON.stringify(data));
        } catch {}
      }
    } catch {
      // Usar branding por defecto en caso de fallo de red
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadBranding();
    return subscribeCompanyChange((nextCompanyId) => {
      void reloadBranding(nextCompanyId || undefined);
    });
  }, [reloadBranding]);

  // Actualizar el título de la pestaña del navegador dinámicamente
  useEffect(() => {
    if (branding.companyName) {
      document.title = `${branding.companyName} — Sistema de Gestión POS`;
    }
  }, [branding.companyName]);

  return (
    <BrandingContext.Provider
      value={{
        branding,
        loading,
        setBranding,
        reloadBranding,
      }}
    >
      {children}
    </BrandingContext.Provider>
  );
};

export const useBranding = () => useContext(BrandingContext);
