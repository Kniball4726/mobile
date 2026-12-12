import React from 'react';
import { Bot, Building2, X } from 'lucide-react';
import { UserProfile } from '../../../types/domain.types';

interface HelpBotHeaderProps {
  user: UserProfile;
  companyName: string;
  onClose: () => void;
}

export const HelpBotHeader: React.FC<HelpBotHeaderProps> = ({
  user,
  companyName,
  onClose,
}) => (
  <>
    <div className="bg-gradient-to-r from-[#1B5E91] to-[#2563EB] text-white p-3.5 flex items-center justify-between select-none shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="rounded-full bg-white/15 p-1.5 border border-white/20 flex items-center justify-center">
          <Bot className="h-5 w-5 text-amber-300" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-extrabold tracking-tight">
              JustiBot Copiloto
            </h3>
            <span className="bg-emerald-400 text-slate-900 text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full">
              Offline
            </span>
          </div>
          <p className="text-[10px] text-blue-100 flex items-center gap-1">
            <span>{companyName}</span>
            <span>•</span>
            <span className="font-semibold text-amber-200">Rol: {user.role}</span>
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="rounded-full p-1.5 hover:bg-white/20 text-white transition active:scale-90"
        title="Cerrar asistente"
        aria-label="Cerrar asistente"
      >
        <X className="h-4 w-4" />
      </button>
    </div>

    <div className="bg-[#EBF4FC] dark:bg-slate-800/80 px-3.5 py-1.5 border-b border-[#B8D7F5] dark:border-slate-700 text-[11px] flex items-center justify-between text-slate-700 dark:text-slate-300">
      <span className="truncate font-semibold">
        ¡Hola, {user.fullName.split(' ')[0]}!
      </span>
      <span className="flex items-center gap-1 text-[10px] font-bold text-[#1B5E91] dark:text-sky-300 bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-[#9CC2E5] dark:border-slate-600">
        <Building2 className="h-3 w-3" />
        {user.branch || 'LOCALES'}
      </span>
    </div>
  </>
);
