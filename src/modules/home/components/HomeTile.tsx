import React from 'react';
import { Lock } from 'lucide-react';

interface HomeTileProps {
  label: string;
  /** Texto secundario entre paréntesis, ej: "(Historial POS)" */
  sublabel?: string;
  onClick: () => void;
  /** Si es true, la tarjeta se muestra deshabilitada con candado y "Requiere Caja". */
  locked?: boolean;
  title?: string;
  lockedTitle?: string;
}

const TILE_CLASS =
  'h-28 sm:h-32 sm:w-36 rounded border border-[#9CC2E5] dark:border-slate-700 bg-gradient-to-b from-[#DCECFB] to-[#C7E0F8] dark:from-slate-800 dark:to-slate-900 p-3 flex flex-col items-center justify-center text-center shadow-sm hover:from-[#CBE3FA] hover:to-[#B4D6F5] dark:hover:from-slate-700 dark:hover:to-slate-800 active:scale-[0.98] transition cursor-pointer relative';

const LOCKED_TILE_CLASS =
  'h-28 sm:h-32 sm:w-36 rounded border border-slate-300 dark:border-slate-800 bg-slate-100/90 dark:bg-slate-800/50 p-3 flex flex-col items-center justify-center text-center shadow-xs opacity-50 cursor-not-allowed select-none relative';

export const HomeTile: React.FC<HomeTileProps> = ({
  label,
  sublabel,
  onClick,
  locked = false,
  title,
  lockedTitle,
}) => (
  <button
    type="button"
    disabled={locked}
    onClick={() => {
      if (!locked) onClick();
    }}
    className={locked ? LOCKED_TILE_CLASS : TILE_CLASS}
    title={locked ? lockedTitle : title}
  >
    {locked && (
      <div className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-200/90 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
        <Lock className="h-3 w-3" />
      </div>
    )}
    <span
      className={`text-xs sm:text-[13px] font-bold leading-snug ${
        locked
          ? 'text-slate-500 dark:text-slate-400'
          : 'text-[#1B5E91] dark:text-sky-300'
      }`}
    >
      {label}
      {sublabel && (
        <>
          <br />
          <span
            className={`text-[11px] font-normal ${
              locked
                ? 'text-slate-400 dark:text-slate-500'
                : 'text-[#2D6DA3] dark:text-sky-400/80'
            }`}
          >
            {sublabel}
          </span>
        </>
      )}
    </span>
    {locked && (
      <span className="mt-1 text-[9px] font-bold text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
        <Lock className="h-2.5 w-2.5" /> Requiere Caja
      </span>
    )}
  </button>
);
