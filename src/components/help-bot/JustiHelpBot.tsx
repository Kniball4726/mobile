import React, { useMemo, useState } from 'react';
import { useBranding } from '../../context/BrandingContext';
import {
  ActiveScreen,
  MasterTab,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { HelpBotFab } from './components/HelpBotFab';
import { HelpBotHeader } from './components/HelpBotHeader';
import { HelpTopicDetail } from './components/HelpTopicDetail';
import { HelpTopicList } from './components/HelpTopicList';
import { HELP_TOPICS, HelpTopic } from './help-content';

interface JustiHelpBotProps {
  user: UserProfile;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab | MasterTab) => void;
}

export const JustiHelpBot: React.FC<JustiHelpBotProps> = ({
  user,
  onNavigate,
}) => {
  const { branding } = useBranding();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<HelpTopic | null>(null);
  const [showAllRoles, setShowAllRoles] = useState(false);

  const filteredTopics = useMemo(() => {
    let list = showAllRoles
      ? HELP_TOPICS
      : HELP_TOPICS.filter((topic) => topic.roles.includes(user.role));

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.question.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.steps.some((s) => s.toLowerCase().includes(q)),
      );
    }

    return list;
  }, [user.role, showAllRoles, searchQuery]);

  const handleClose = () => {
    setIsOpen(false);
    setSelectedTopic(null);
  };

  const handleActionClick = (topic: HelpTopic) => {
    if (topic.targetScreen) {
      onNavigate(topic.targetScreen, topic.targetTab);
      handleClose();
    }
  };

  return (
    <>
      {!isOpen && <HelpBotFab onOpen={() => setIsOpen(true)} />}

      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-4 sm:w-96 sm:max-h-[620px] h-full sm:h-[620px] z-50 flex flex-col bg-white dark:bg-slate-900 sm:rounded-xl shadow-2xl border border-[#80AED8] dark:border-slate-700 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <HelpBotHeader
            user={user}
            companyName={branding.companyName || 'JustiMobile POS'}
            onClose={handleClose}
          />

          {selectedTopic ? (
            <HelpTopicDetail
              topic={selectedTopic}
              onBack={() => setSelectedTopic(null)}
              onAction={handleActionClick}
            />
          ) : (
            <HelpTopicList
              userRole={user.role}
              topics={filteredTopics}
              searchQuery={searchQuery}
              showAllRoles={showAllRoles}
              onSearchChange={setSearchQuery}
              onToggleShowAllRoles={() => setShowAllRoles((prev) => !prev)}
              onSelectTopic={setSelectedTopic}
            />
          )}

          <div className="p-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 text-center text-[10px] text-slate-500 dark:text-slate-400 select-none">
            JustiBot v2.0 • {branding.companyName || 'SaaS Multi-Tenant'} • Soporte 100% Offline
          </div>
        </div>
      )}
    </>
  );
};
