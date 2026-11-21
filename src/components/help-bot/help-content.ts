import { ADMIN_HELP_TOPICS } from './content/admin-topics';
import { CASHIER_HELP_TOPICS } from './content/cashier-topics';
import { CRM_HELP_TOPICS } from './content/crm-topics';
import { HelpTopic } from './content/help-topic.types';
import { MASTER_HELP_TOPICS } from './content/master-topics';

export type { HelpTopic } from './content/help-topic.types';

export const HELP_TOPICS: HelpTopic[] = [
  ...CASHIER_HELP_TOPICS,
  ...CRM_HELP_TOPICS,
  ...ADMIN_HELP_TOPICS,
  ...MASTER_HELP_TOPICS,
];
