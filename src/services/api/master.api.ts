import { MasterCompaniesApi } from './master/master-companies.api';
import { MasterIntegrationsApi } from './master/master-integrations.api';
import { MasterSecurityApi } from './master/master-security.api';
import { MasterSettingsApi } from './master/master-settings.api';

export { PublicApi } from './master/public.api';

export const MasterApi = {
  ...MasterSettingsApi,
  ...MasterIntegrationsApi,
  ...MasterSecurityApi,
  ...MasterCompaniesApi,
};
