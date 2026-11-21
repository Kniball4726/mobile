import React from 'react';
import { ChevronRight, HelpCircle, Layers, Search, Shield } from 'lucide-react';
import { UserRole } from '../../../types/domain.types';
import { HelpTopic } from '../help-content';

interface HelpTopicListProps {
  userRole: UserRole;
  topics: HelpTopic[];
  searchQuery: string;
  showAllRoles: boolean;
  onSearchChange: (value: string) => void;
  onToggleShowAllRoles: () => void;
  onSelectTopic: (topic: HelpTopic) => void;
}

export const HelpTopicList: React.FC<HelpTopicListProps> = ({
  userRole,
  topics,
  searchQuery,
  showAllRoles,
  onSearchChange,
  onToggleShowAllRoles,
  onSelectTopic,
}) => (
  <div className="flex-1 flex flex-col overflow-hidden">
    <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFD] dark:bg-slate-900/60 space-y-2">
      <div className="relative">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar tema, arqueo, QR, precios..."
          className="w-full pl-8.5 pr-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1B5E91]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px]">
        <span className="font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1">
          <Shield className="h-3 w-3 text-[#1B5E91]" />
          {showAllRoles ? 'Todos los Roles' : `Guías para ${userRole}`}
        </span>
        <button
          type="button"
          onClick={onToggleShowAllRoles}
          className="text-[#1B5E91] dark:text-sky-300 font-bold hover:underline flex items-center gap-0.5"
        >
          <Layers className="h-3 w-3" />
          {showAllRoles ? 'Solo mi rol' : 'Ver todos los roles'}
        </button>
      </div>
    </div>

    <div className="flex-1 overflow-y-auto p-2 space-y-1.5 text-xs">
      {topics.length === 0 ? (
        <div className="py-12 text-center text-slate-400 text-xs space-y-1">
          <HelpCircle className="h-8 w-8 mx-auto text-slate-300 dark:text-slate-600" />
          <p className="font-bold">No se encontraron temas coincidentes.</p>
          <p className="text-[11px]">
            Intente buscar por &quot;caja&quot;, &quot;arqueo&quot;,
            &quot;descuento&quot;, &quot;precios&quot; o &quot;offline&quot;.
          </p>
        </div>
      ) : (
        topics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => onSelectTopic(topic)}
            className="w-full text-left p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:bg-[#EBF4FC] dark:hover:bg-slate-700/50 hover:border-[#9CC2E5] transition active:scale-[0.99] flex items-center justify-between gap-2 shadow-2xs group"
          >
            <div className="space-y-1 pr-1">
              <div className="flex items-center gap-1.5">
                <span className="inline-block rounded bg-[#DCEAF7] dark:bg-slate-700 text-[#1B5E91] dark:text-sky-300 text-[9px] font-extrabold uppercase px-1.5 py-0.2">
                  {topic.category}
                </span>
                {showAllRoles && (
                  <span className="text-[9px] font-bold text-slate-400">
                    [{topic.roles.join(', ')}]
                  </span>
                )}
              </div>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#1B5E91] dark:group-hover:text-sky-300 text-xs leading-snug">
                {topic.question}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                {topic.summary}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#1B5E91] dark:group-hover:text-sky-300 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        ))
      )}
    </div>
  </div>
);
