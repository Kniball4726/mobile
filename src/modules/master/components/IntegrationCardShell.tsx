import React from 'react';
import { RefreshCw } from 'lucide-react';

export type IntegrationBadgeTone = 'emerald' | 'amber' | 'neutral';

export interface IntegrationToggleOption {
  id: string;
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
  accentClassName: string;
}

interface IntegrationCardShellProps {
  borderClassName: string;
  headerBgClassName: string;
  icon: React.ReactNode;
  title: React.ReactNode;
  badgeLabel: string;
  badgeTone: IntegrationBadgeTone;
  notice: React.ReactNode;
  testResultBanner?: React.ReactNode;
  toggles?: IntegrationToggleOption[];
  testing: boolean;
  testDisabled?: boolean;
  testingLabel: string;
  testLabel: string;
  onTestConnection: () => void;
  saving: boolean;
  savingLabel?: string;
  saveLabel: string;
  saveIcon: React.ReactNode;
  onSave: (e: React.FormEvent) => void;
  children: React.ReactNode;
}

const BADGE_TONE_CLASSES: Record<IntegrationBadgeTone, string> = {
  emerald: 'bg-emerald-400 text-slate-900',
  amber: 'bg-amber-400 text-slate-900',
  neutral: 'bg-slate-700 text-slate-200',
};

export const IntegrationCardShell: React.FC<IntegrationCardShellProps> = ({
  borderClassName,
  headerBgClassName,
  icon,
  title,
  badgeLabel,
  badgeTone,
  notice,
  testResultBanner,
  toggles,
  testing,
  testDisabled = false,
  testingLabel,
  testLabel,
  onTestConnection,
  saving,
  savingLabel = 'Guardando...',
  saveLabel,
  saveIcon,
  onSave,
  children,
}) => {
  return (
    <div
      className={`border ${borderClassName} bg-white dark:bg-slate-900 shadow-sm transition-colors`}
    >
      <div
        className={`${headerBgClassName} text-white px-3 py-2 flex items-center justify-between font-bold text-xs`}
      >
        <span className="flex items-center gap-2">
          {icon}
          <span>{title}</span>
        </span>
        <span
          className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${BADGE_TONE_CLASSES[badgeTone]}`}
        >
          {badgeLabel}
        </span>
      </div>

      <form onSubmit={onSave} className="p-3 sm:p-4 space-y-4 text-xs">
        <div className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px] bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded border border-slate-200 dark:border-slate-800">
          {notice}
        </div>

        {testResultBanner}

        {toggles && toggles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {toggles.map((toggle) => (
              <div
                key={toggle.id}
                className="flex items-center gap-2 p-2 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60"
              >
                <input
                  type="checkbox"
                  id={toggle.id}
                  checked={toggle.checked}
                  onChange={(e) => toggle.onChange(e.target.checked)}
                  className={`h-4 w-4 rounded ${toggle.accentClassName}`}
                />
                <label
                  htmlFor={toggle.id}
                  className="font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  {toggle.label}
                </label>
              </div>
            ))}
          </div>
        )}

        {children}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            disabled={testDisabled}
            onClick={onTestConnection}
            className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-700 shadow-sm flex items-center gap-1.5 transition active:scale-95 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${testing ? 'animate-spin' : ''}`}
            />
            <span>{testing ? testingLabel : testLabel}</span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="justi-btn-primary px-4 py-1.5 text-xs font-bold shadow-sm flex items-center gap-1.5 disabled:opacity-50"
          >
            {saveIcon}
            <span>{saving ? savingLabel : saveLabel}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
