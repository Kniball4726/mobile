import React from 'react';
import { KeyRound, LogOut, Moon, Sun } from 'lucide-react';

interface DrawerFooterProps {
  isDark: boolean;
  onToggleDarkMode?: () => void;
  onChangePassword?: () => void;
  onLogout: () => void;
}

export const DrawerFooter: React.FC<DrawerFooterProps> = ({
  isDark,
  onToggleDarkMode,
  onChangePassword,
  onLogout,
}) => (
  <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-2">
    {onToggleDarkMode && (
      <button
        type="button"
        onClick={onToggleDarkMode}
        aria-label="Modo oscuro"
        role="switch"
        aria-checked={isDark}
        className="w-full flex items-center justify-between px-3 py-2 rounded-md font-semibold text-xs text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition shadow-xs"
      >
        <div className="flex items-center gap-2.5">
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-600" />
          )}
          <span>Modo Oscuro</span>
        </div>
        <span
          className={`text-xs px-1.5 py-0.5 rounded font-semibold ${
            isDark
              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
              : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
          }`}
        >
          {isDark ? 'Activo' : 'Inactivo'}
        </span>
      </button>
    )}

    {onChangePassword && (
      <button
        type="button"
        onClick={onChangePassword}
        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition"
      >
        <KeyRound className="h-3.5 w-3.5 text-[#1B5E91] dark:text-blue-400" />
        <span>Cambiar Contraseña</span>
      </button>
    )}

    <button
      type="button"
      onClick={onLogout}
      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 font-bold text-xs border border-red-200 dark:border-red-900 transition"
    >
      <LogOut className="h-4 w-4" />
      <span>Cerrar Sesión</span>
    </button>
    <div className="text-center text-[10px] text-slate-500 dark:text-slate-400">
      JustiMobile POS & CRM • v1.2.0
    </div>
  </div>
);
