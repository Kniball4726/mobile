import { request } from './client';

export interface HealthApiResponse {
  dataEnvironment?: unknown;
}

export const HealthApi = {
  getStatus(): Promise<HealthApiResponse> {
    return request<HealthApiResponse>('/health', { method: 'GET' });
  },
};
