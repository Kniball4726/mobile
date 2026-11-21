import {
  ActiveScreen,
  MasterTab,
  TesoreriaTab,
  UserRole,
} from '../../../types/domain.types';

export interface HelpTopic {
  id: string;
  roles: UserRole[];
  category: string;
  question: string;
  summary: string;
  steps: string[];
  tips?: string[];
  targetScreen?: ActiveScreen;
  targetTab?: TesoreriaTab | MasterTab;
  actionButtonText?: string;
}
