import React from 'react';
import { AlertTriangle, Download, RefreshCw, ShieldCheck } from 'lucide-react';
import { useBranding } from '../../context/BrandingContext';
import {
  ActiveScreen,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { JustiFooter } from '../../components/JustiFooter';
import { BiKpiCards } from './components/BiKpiCards';
import { BiSalesTrendChart } from './components/BiSalesTrendChart';
import { BiPaymentMixChart } from './components/BiPaymentMixChart';
import { BiTopProductsTable } from './components/BiTopProductsTable';
import { BiBranchBenchmark } from './components/BiBranchBenchmark';
import { BiStaffLeaderboard } from './components/BiStaffLeaderboard';
import { BiFilterBar } from './components/BiFilterBar';
import { BiQuickActions } from './components/BiQuickActions';
import { BiSupervisionTab } from './components/BiSupervisionTab';
import { useBiDashboard } from './hooks/useBiDashboard';
import { exportBiDashboardCsv } from './utils/bi-csv-export';

interface BiDashboardViewProps {
  token: string;
  user: UserProfile;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab) => void;
}

export const BiDashboardView: React.FC<BiDashboardViewProps> = ({
  token,
  user: _user,
  onNavigate,
}) => {
  const { branding } = useBranding();
  const {
    activeTab,
    setActiveTab,
    timeRange,
    setTimeRange,
    branchFilter,
    setBranchFilter,
    biData,
    openRegisters,
    todayExpenses,
    lowStockProducts,
    loading,
    error,
    lastUpdated,
    loadAllData,
    handleCloseRegisterAdmin,
  } = useBiDashboard(token);

  const handleExportCsv = () => {
    if (!biData) return;
    exportBiDashboardCsv(biData, branding.companyName);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-6 transition-colors">
      {/* Franja Superior Corporativa */}
      <div className="justi-title-strip flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2">
        <h1 className="flex items-center gap-2 text-[inherit] font-bold">
          <ShieldCheck className="h-5 w-5 text-[#1B5E91] dark:text-sky-300" />
          <span className="font-extrabold text-lg text-slate-800 dark:text-slate-100 sm:text-xl">
            Inteligencia de Negocios & Supervisión Administrativa
          </span>
        </h1>

        <div className="flex items-center gap-2">
          {lastUpdated && (
            <span className="hidden sm:inline text-[11px] text-slate-500 dark:text-slate-400">
              Sincronizado: {lastUpdated}
            </span>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={!biData || loading}
            className="flex items-center gap-1.5 rounded border border-[#9CC2E5] bg-white/80 dark:bg-slate-800 px-2.5 py-1 text-xs font-bold text-[#1B5E91] dark:text-sky-300 hover:bg-white dark:hover:bg-slate-700 shadow-sm transition active:scale-95 disabled:opacity-50"
            title="Exportar métricas ejecutivas a archivo CSV"
            aria-label="Exportar métricas ejecutivas a archivo CSV"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Exportar Excel</span>
          </button>
          <button
            type="button"
            onClick={loadAllData}
            disabled={loading}
            className="rounded border border-[#9CC2E5] bg-white/80 dark:bg-slate-800 p-1.5 text-xs text-[#1B5E91] dark:text-sky-300 hover:bg-white dark:hover:bg-slate-700 shadow-sm transition active:scale-95"
            title="Actualizar datos"
            aria-label="Actualizar datos"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-5 space-y-4 max-w-[1440px] w-full mx-auto flex-1">
        {error && <div className="justi-alert-error">{error}</div>}

        <BiFilterBar
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          openRegistersCount={openRegisters.length}
          timeRange={timeRange}
          onChangeTimeRange={setTimeRange}
          branchFilter={branchFilter}
          onChangeBranchFilter={setBranchFilter}
        />

        {/* CONTENIDO PESTAÑA 1: INTELIGENCIA DE NEGOCIOS (BI) */}
        {activeTab === 'BI' && (
          <>
            {loading && !biData ? (
              <div className="py-20 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-2">
                <RefreshCw className="h-6 w-6 animate-spin text-[#1B5E91]" />
                <span>Calculando métricas de Inteligencia de Negocios en tiempo real...</span>
              </div>
            ) : biData ? (
              <div className="space-y-4">
                <BiKpiCards data={biData} />
                <BiSalesTrendChart data={biData} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <BiPaymentMixChart data={biData} />
                  <BiBranchBenchmark data={biData} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <BiTopProductsTable data={biData} />
                  <BiStaffLeaderboard data={biData} />
                </div>

                {lowStockProducts.length > 0 && (
                  <div className="rounded border border-amber-400 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-700 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-amber-900 dark:text-amber-200">
                          Alerta de Stock Crítico: {lowStockProducts.length}{' '}
                          producto{lowStockProducts.length === 1 ? '' : 's'} por
                          debajo del mínimo o agotados
                        </p>
                        <p className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5">
                          {lowStockProducts
                            .slice(0, 4)
                            .map((p) => `${p.name} (${p.stock} u.)`)
                            .join(' · ')}
                          {lowStockProducts.length > 4
                            ? ` y ${lowStockProducts.length - 4} más`
                            : ''}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('INVENTARIO')}
                      className="justi-btn-primary shrink-0 py-1.5 px-3 text-[11px] font-bold"
                    >
                      Reponer en Inventario
                    </button>
                  </div>
                )}

                <BiQuickActions onNavigate={onNavigate} />
              </div>
            ) : null}
          </>
        )}

        {/* CONTENIDO PESTAÑA 2: SUPERVISIÓN OPERATIVA & CAJAS EN VIVO */}
        {activeTab === 'SUPERVISION' && (
          <BiSupervisionTab
            openRegisters={openRegisters}
            todayExpenses={todayExpenses}
            onCloseRegister={handleCloseRegisterAdmin}
            onNavigate={onNavigate}
          />
        )}
      </div>

      <JustiFooter className="mt-8" />
    </div>
  );
};
