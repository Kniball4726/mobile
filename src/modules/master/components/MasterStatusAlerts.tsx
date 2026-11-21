import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface MasterStatusAlertsProps {
  error: string | null;
  success: string | null;
}

export const MasterStatusAlerts: React.FC<MasterStatusAlertsProps> = ({
  error,
  success,
}) => {
  if (!error && !success) return null;

  return (
    <>
      {error && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg flex items-center gap-2 text-xs sm:text-sm text-red-700 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-300 dark:border-emerald-700 rounded-lg flex items-center gap-2 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}
    </>
  );
};
