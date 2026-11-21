import {
  MaskedAfipSettings,
  MaskedMercadoPagoSettings,
  TestAfipConnectionResult,
  TestMpConnectionResult,
} from '../../../types/domain.types';
import { request } from '../client';
import { buildCompanyQuery } from './public.api';

export const MasterIntegrationsApi = {
  getMercadoPagoSettings(
    token: string,
    companyId?: string,
  ): Promise<MaskedMercadoPagoSettings> {
    return request<MaskedMercadoPagoSettings>(
      `/master/integrations/mercadopago${buildCompanyQuery(companyId)}`,
      { method: 'GET' },
      token,
    );
  },

  updateMercadoPagoSettings(
    token: string,
    payload: {
      isEnabled: boolean;
      isSandbox: boolean;
      publicKey?: string | null;
      accessToken?: string | null;
      webhookSecret?: string | null;
      posId?: string | null;
      userId?: string | null;
    },
    companyId?: string,
  ): Promise<MaskedMercadoPagoSettings> {
    return request<MaskedMercadoPagoSettings>(
      `/master/integrations/mercadopago${buildCompanyQuery(companyId)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  testMercadoPagoConnection(
    token: string,
    accessTokenOverride?: string,
    companyId?: string,
  ): Promise<TestMpConnectionResult> {
    return request<TestMpConnectionResult>(
      `/master/integrations/mercadopago/test-connection${buildCompanyQuery(companyId)}`,
      {
        method: 'POST',
        body: JSON.stringify({ accessToken: accessTokenOverride }),
      },
      token,
    );
  },

  getAfipSettings(
    token: string,
    companyId?: string,
  ): Promise<MaskedAfipSettings> {
    return request<MaskedAfipSettings>(
      `/master/integrations/afip${buildCompanyQuery(companyId)}`,
      { method: 'GET' },
      token,
    );
  },

  updateAfipSettings(
    token: string,
    payload: {
      isEnabled: boolean;
      isProduction: boolean;
      cuit?: string | null;
      puntoVenta?: number | null;
      cert?: string | null;
      privateKey?: string | null;
      defaultConcepto?: number;
      defaultCbteTipo?: number;
    },
    companyId?: string,
  ): Promise<MaskedAfipSettings> {
    return request<MaskedAfipSettings>(
      `/master/integrations/afip${buildCompanyQuery(companyId)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      token,
    );
  },

  testAfipConnection(
    token: string,
    options?: {
      cuitOverride?: string;
      isProductionOverride?: boolean;
    },
    companyId?: string,
  ): Promise<TestAfipConnectionResult> {
    return request<TestAfipConnectionResult>(
      `/master/integrations/afip/test-connection${buildCompanyQuery(companyId)}`,
      {
        method: 'POST',
        body: options ? JSON.stringify(options) : undefined,
      },
      token,
    );
  },
};
