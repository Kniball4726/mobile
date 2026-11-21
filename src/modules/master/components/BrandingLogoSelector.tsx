import React from 'react';
import { PRESET_LOGOS } from '../constants/branding.constants';

interface BrandingLogoSelectorProps {
  selectedLogoUrl: string;
  customLogoInput: string;
  onSelectPreset: (url: string) => void;
  onChangeCustomLogo: (url: string) => void;
}

export const BrandingLogoSelector: React.FC<BrandingLogoSelectorProps> = ({
  selectedLogoUrl,
  customLogoInput,
  onSelectPreset,
  onChangeCustomLogo,
}) => {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
        Seleccionar Logotipo del Sistema
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        {PRESET_LOGOS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => onSelectPreset(preset.url)}
            className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
              selectedLogoUrl === preset.url && !customLogoInput
                ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 ring-1 ring-amber-400'
                : 'border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
            }`}
          >
            <div className="h-12 w-12 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 p-1">
              <img
                src={preset.url}
                alt={preset.label}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                {preset.label}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {preset.type.toUpperCase()} • {preset.url}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-2">
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
          O ingresa la ruta / URL de un logotipo personalizado:
        </label>
        <input
          type="text"
          value={customLogoInput}
          onChange={(e) => onChangeCustomLogo(e.target.value)}
          placeholder="Ej. /mi-logo-empresa.svg o https://..."
          className="w-full text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-amber-500 outline-none font-mono"
        />
      </div>
    </div>
  );
};
