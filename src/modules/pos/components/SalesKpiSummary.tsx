import React from 'react';
import { formatPesos } from '../../../utils/formatters';
import { UserSalesSummary } from '../hooks/useUserSalesReport';

interface SalesKpiSummaryProps {
  summary: UserSalesSummary;
}

export const SalesKpiSummary: React.FC<SalesKpiSummaryProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
      <div className="rounded border border-[#80AED8] bg-[#DCEAF7] p-2.5">
        <div className="text-[11px] font-bold text-slate-600">
          Ventas Completadas
        </div>
        <div className="text-lg font-extrabold text-[#1B5E91]">
          {summary.count}
        </div>
      </div>
      <div className="rounded border border-[#80AED8] bg-[#DCEAF7] p-2.5">
        <div className="text-[11px] font-bold text-slate-600">
          Total Facturado
        </div>
        <div className="text-lg font-extrabold text-emerald-800">
          ${formatPesos(summary.totalPesos)}
        </div>
      </div>
      <div className="rounded border border-[#80AED8] bg-[#DCEAF7] p-2.5">
        <div className="text-[11px] font-bold text-slate-600">
          Descuentos CRM Otorgados
        </div>
        <div className="text-lg font-extrabold text-[#1B5E91]">
          ${formatPesos(summary.totalDiscountPesos)}
        </div>
      </div>
    </div>
  );
};
