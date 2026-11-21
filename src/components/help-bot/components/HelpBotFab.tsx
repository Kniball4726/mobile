import React from 'react';
import { Bot } from 'lucide-react';

interface HelpBotFabProps {
  onOpen: () => void;
}

export const HelpBotFab: React.FC<HelpBotFabProps> = ({ onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className="fixed bottom-[66px] right-2.5 sm:bottom-4 sm:right-4 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1B5E91] to-[#2563EB] text-white p-2.5 sm:px-3.5 sm:py-2.5 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all select-none group border border-white/20"
    title="Abrir Asistente de Ayuda JustiBot"
    aria-label="Asistente de Ayuda JustiBot"
  >
    <div className="relative">
      <Bot className="h-5 w-5 text-amber-300 transition-transform group-hover:rotate-12" />
      <span className="absolute -top-1 -right-1 flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300" />
      </span>
    </div>
    <span className="hidden sm:inline text-xs font-bold tracking-wide drop-shadow-xs">
      Ayuda JustiBot
    </span>
  </button>
);
