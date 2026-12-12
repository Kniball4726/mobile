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

const TILE_CLASS = 'justi-home-tile relative';
const LOCKED_TILE_CLASS = 'justi-home-tile relative border-dashed';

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
            className={`text-sm font-normal ${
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
      <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <Lock className="h-2.5 w-2.5" /> Requiere Caja
      </span>
    )}
  </button>
);
