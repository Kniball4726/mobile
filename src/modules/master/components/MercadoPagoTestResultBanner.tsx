import React from 'react';
import { Check } from 'lucide-react';

interface MercadoPagoTestResultBannerProps {
  result: { success: boolean; message: string; nickname?: string } | null;
}

export const MercadoPagoTestResultBanner: React.FC<
  MercadoPagoTestResultBannerProps
> = ({ result }) => {
  if (!result) return null;

  return (
    <div
      className={`p-2.5 rounded text-xs flex items-center gap-2 ${
        result.success
          ? 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-400 text-emerald-900 dark:text-emerald-200 font-semibold'
          : 'bg-red-50 dark:bg-red-950/50 border border-red-400 text-red-900 dark:text-red-200'
      }`}
    >
      <Check
        className={`h-4 w-4 ${
          result.success ? 'text-emerald-600' : 'text-red-600'
        }`}
      />
      <span>{result.message}</span>
    </div>
  );
};
