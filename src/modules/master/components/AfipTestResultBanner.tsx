import React from 'react';
import { Check } from 'lucide-react';
import { TestAfipConnectionResult } from '../../../types/domain.types';

interface AfipTestResultBannerProps {
  result: TestAfipConnectionResult | null;
}

export const AfipTestResultBanner: React.FC<AfipTestResultBannerProps> = ({
  result,
}) => {
  if (!result) return null;

  return (
    <div
      className={`p-2.5 rounded text-xs flex flex-col gap-1.5 ${
        result.success
          ? 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-400 text-emerald-900 dark:text-emerald-200 font-semibold'
          : 'bg-amber-50 dark:bg-amber-950/50 border border-amber-400 text-amber-900 dark:text-amber-200'
      }`}
    >
      <div className="flex items-center gap-2">
        <Check
          className={`h-4 w-4 flex-shrink-0 ${
            result.success ? 'text-emerald-600' : 'text-amber-600'
          }`}
        />
        <span>{result.message}</span>
      </div>
      {result.servers && (
        <div className="flex flex-wrap gap-3 text-[10px] pl-6 text-slate-600 dark:text-slate-300">
          <span>
            AppServer:{' '}
            <strong className="text-slate-900 dark:text-white">
              {result.servers.appServer}
            </strong>
          </span>
          <span>
            DbServer:{' '}
            <strong className="text-slate-900 dark:text-white">
              {result.servers.dbServer}
            </strong>
          </span>
          <span>
            AuthServer:{' '}
            <strong className="text-slate-900 dark:text-white">
              {result.servers.authServer}
            </strong>
          </span>
          {result.diagnostics?.latencyMs !== undefined && (
            <span>
              Latencia: <strong>{result.diagnostics.latencyMs}ms</strong>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
