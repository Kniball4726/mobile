import React from 'react';
import { Bot } from 'lucide-react';

interface HelpBotFabProps {
  onOpen: () => void;
}

export const HelpBotFab: React.FC<HelpBotFabProps> = ({ onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className="justi-help-fab fixed right-2.5 z-40 flex items-center gap-2 rounded-full px-2.5 py-2.5 text-white shadow-lg transition-[transform,box-shadow] hover:shadow-xl active:scale-95 sm:right-4 sm:px-3.5"
    title="Abrir Asistente de Ayuda JustiBot"
    aria-label="Asistente de Ayuda JustiBot"
  >
    <div className="relative">
      <Bot className="h-5 w-5 text-amber-300 transition-transform group-hover:rotate-12" />
    </div>
    <span className="hidden sm:inline text-xs font-bold tracking-wide drop-shadow-xs">
      Ayuda JustiBot
    </span>
  </button>
);
