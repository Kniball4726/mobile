import { PublicBrandingInfo } from '../../../types/domain.types';
import { request } from '../client';

export function buildCompanyQuery(companyId?: string): string {
  return companyId ? `?companyId=${encodeURIComponent(companyId)}` : '';
}

export const PublicApi = {
  getBranding(companyId?: string): Promise<PublicBrandingInfo> {
    return request<PublicBrandingInfo>(
      `/public/branding${buildCompanyQuery(companyId)}`,
      { method: 'GET' },
    );
  },
};
