import React from 'react';
import { JustiFooter } from '../../components/JustiFooter';
import { UserProfile } from '../../types/domain.types';
import { SalesFilterBar } from './components/SalesFilterBar';
import { SalesHistoryDesktopTable } from './components/SalesHistoryDesktopTable';
import { SalesHistoryMobileList } from './components/SalesHistoryMobileList';
import { SalesKpiSummary } from './components/SalesKpiSummary';
import { useUserSalesReport } from './hooks/useUserSalesReport';

interface VentasPorUsuarioViewProps {
  token: string;
  user: UserProfile;
}

export const VentasPorUsuarioView: React.FC<VentasPorUsuarioViewProps> = ({
  token,
  user,
}) => {
  const report = useUserSalesReport(token, user);

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-4 transition-colors">
      <h1 className="justi-title-strip">
        {report.isAdminOrMaster
          ? 'Ventas por Usuario (Control de Vendedores)'
          : 'Mis Ventas Registradas'}
      </h1>

      <div className="p-2.5 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {report.error && (
          <div role="alert" className="justi-alert-error">
            {report.error}
          </div>
        )}
        {report.actionMsg && (
          <div role="status" aria-live="polite" className="justi-alert-success">
            {report.actionMsg}
          </div>
        )}

        <SalesFilterBar
          isAdminOrMaster={report.isAdminOrMaster}
          sellers={report.sellers}
          selectedCashierId={report.selectedCashierId}
          onSelectCashier={report.setSelectedCashierId}
          activeRegisterOnly={report.activeRegisterOnly}
          onChangeActiveRegisterOnly={report.setActiveRegisterOnly}
          fromDate={report.fromDate}
          onFromDateChange={report.setFromDate}
          toDate={report.toDate}
          onToDateChange={report.setToDate}
          onClearDates={report.clearDates}
          searchQuery={report.searchQuery}
          onSearchChange={report.setSearchQuery}
          loading={report.loading}
          onRefresh={report.loadSales}
          onExportCsv={report.exportCsv}
        />

        <SalesKpiSummary summary={report.summary} />

        <SalesHistoryMobileList
          sales={report.filteredSales}
          sellerMap={report.sellerMap}
          user={user}
          loading={report.loading}
          activeRegisterOnly={report.activeRegisterOnly}
          canCancel={report.isAdminOrMaster}
          cancellingId={report.cancellingId}
          onCancelSale={report.cancelSale}
        />

        <SalesHistoryDesktopTable
          sales={report.filteredSales}
          sellerMap={report.sellerMap}
          user={user}
          activeRegisterOnly={report.activeRegisterOnly}
          loading={report.loading}
          canCancel={report.isAdminOrMaster}
          cancellingId={report.cancellingId}
          onCancelSale={report.cancelSale}
        />

        <div className="bg-[#4E8EC2] dark:bg-slate-800 px-3 py-2 text-white flex flex-wrap items-center justify-between gap-2 text-xs rounded-sm">
          <span>
            Página {report.page} · {report.filteredSales.length} comprobante(s)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={report.page <= 1 || report.loading}
              onClick={() => report.setPage((p) => Math.max(1, p - 1))}
              className="rounded bg-white/20 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <span className="rounded bg-white px-2.5 py-1 text-[11px] font-bold text-[#1B5E91]">
              {report.page}
            </span>
            <button
              type="button"
              disabled={!report.hasNextPage || report.loading}
              onClick={() => report.setPage((p) => p + 1)}
              className="rounded bg-white/20 px-2.5 py-1 text-[11px] font-semibold hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Siguiente
            </button>
          </div>
        </div>

        <JustiFooter className="mt-8" />
      </div>
    </div>
  );
};
