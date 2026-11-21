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
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] pb-24 sm:pb-4">
      <div className="justi-title-strip">
        {report.isAdminOrMaster
          ? 'Ventas por Usuario (Control de Vendedores)'
          : 'Mis Ventas Registradas'}
      </div>

      <div className="p-2.5 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {report.error && <div className="justi-alert-error">{report.error}</div>}

        <SalesFilterBar
          isAdminOrMaster={report.isAdminOrMaster}
          sellers={report.sellers}
          selectedCashierId={report.selectedCashierId}
          onSelectCashier={report.setSelectedCashierId}
          activeRegisterOnly={report.activeRegisterOnly}
          onChangeActiveRegisterOnly={report.setActiveRegisterOnly}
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
        />

        <SalesHistoryDesktopTable
          sales={report.filteredSales}
          sellerMap={report.sellerMap}
          user={user}
          activeRegisterOnly={report.activeRegisterOnly}
        />

        <JustiFooter className="mt-8" />
      </div>
    </div>
  );
};
