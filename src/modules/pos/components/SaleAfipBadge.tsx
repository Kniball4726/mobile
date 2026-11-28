import React from 'react';
import { SaleAfipInvoice } from '../../../types/domain.types';

interface SaleAfipBadgeProps {
  afipInvoice?: SaleAfipInvoice | null;
  afipCreditNote?: SaleAfipInvoice | null;
  variant?: 'mobile' | 'desktop';
}

export const SaleAfipBadge: React.FC<SaleAfipBadgeProps> = ({
  afipInvoice,
  afipCreditNote,
  variant = 'desktop',
}) => {
  if (!afipInvoice && !afipCreditNote) return null;

  const isMobile = variant === 'mobile';

  return (
    <div className="space-y-0.5">
      {afipInvoice && (
        <div
          className={
            isMobile
              ? 'text-[10px] font-mono text-emerald-700 dark:text-emerald-300 font-bold'
              : 'text-[10px] font-semibold text-emerald-700 dark:text-emerald-300'
          }
        >
          {isMobile ? `CAE: ${afipInvoice.cae}` : `CAE ${afipInvoice.cae}`}
          {afipInvoice.qrData && (
            <>
              {' · '}
              <a
                href={afipInvoice.qrData}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#1B5E91] dark:text-sky-300"
              >
                QR
              </a>
            </>
          )}
        </div>
      )}
      {afipCreditNote && (
        <div className="text-[10px] font-mono font-bold text-amber-700 dark:text-amber-300">
          NC CAE {afipCreditNote.cae}
          {afipCreditNote.qrData && (
            <>
              {' · '}
              <a
                href={afipCreditNote.qrData}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#1B5E91] dark:text-sky-300"
              >
                QR NC
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
};
