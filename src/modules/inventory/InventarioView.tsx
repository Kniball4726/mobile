import React from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { JustiFooter } from '../../components/JustiFooter';
import { InventoryStatsBanner } from './components/InventoryStatsBanner';
import { InventoryTable } from './components/InventoryTable';
import { ProductKardexModal } from './components/ProductKardexModal';
import { StockAdjustModal } from './components/StockAdjustModal';
import { useInventoryState } from './hooks/useInventoryState';

interface InventarioViewProps {
  token: string;
  onInventoryUpdated?: () => void;
}

export const InventarioView: React.FC<InventarioViewProps> = ({
  token,
  onInventoryUpdated,
}) => {
  const inv = useInventoryState(token, onInventoryUpdated);

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-4 transition-colors">
      <div className="justi-title-strip flex items-center justify-between">
        <h1 className="m-0 text-[inherit] font-bold">
          Control de Inventario, Alertas de Stock Bajo y Kardex
        </h1>
        <span className="text-[11px] font-normal opacity-90 hidden sm:inline">
          Transacciones ACID de Stock
        </span>
      </div>

      <div className="p-2.5 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {inv.error && <div className="justi-alert-error">{inv.error}</div>}
        {inv.successMsg && (
          <div className="justi-alert-success">{inv.successMsg}</div>
        )}

        {/* 1. KPIs de Inventario */}
        <InventoryStatsBanner
          stats={inv.stats}
          onlyLowStock={inv.onlyLowStock}
          onToggleOnlyLowStock={() => inv.setOnlyLowStock((prev) => !prev)}
        />

        {/* 2. Barra de filtros de búsqueda */}
        <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-800 border border-[#9CC2E5] dark:border-slate-700 rounded p-2.5 text-xs">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por nombre, SKU o código de barras..."
              value={inv.search}
              onChange={(e) => inv.setSearch(e.target.value)}
              className="justi-input w-full pl-8 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>

          <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={inv.onlyLowStock}
              onChange={(e) => inv.setOnlyLowStock(e.target.checked)}
              className="rounded border-slate-300"
            />
            <span>Solo stock bajo / agotado</span>
          </label>

          <button
            type="button"
            onClick={() => void inv.loadProducts()}
            disabled={inv.loading}
            className="px-3 py-1.5 rounded border border-[#1B5E91] text-[#1B5E91] dark:text-sky-300 dark:border-sky-500 font-bold inline-flex items-center gap-1 hover:bg-sky-50 dark:hover:bg-slate-700"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${inv.loading ? 'animate-spin' : ''}`}
            />
            <span>Actualizar</span>
          </button>
        </div>

        {/* 3. Tabla de Stock y Acciones */}
        <InventoryTable
          products={inv.filteredProducts}
          loading={inv.loading}
          onAdjust={inv.setAdjustProduct}
          onKardex={(p) => void inv.handleOpenKardex(p)}
        />

        <JustiFooter className="mt-8" />
      </div>

      {/* 4. Modales Desacoplados */}
      <StockAdjustModal
        product={inv.adjustProduct}
        saving={inv.savingAdjust}
        onClose={() => inv.setAdjustProduct(null)}
        onSubmit={inv.handleConfirmAdjust}
      />

      <ProductKardexModal
        product={inv.kardexProduct}
        movements={inv.kardexMovements}
        loading={inv.loadingKardex}
        typeFilter={inv.kardexType}
        onTypeFilterChange={(v) => {
          inv.setKardexType(v);
          inv.setKardexPage(1);
        }}
        fromDate={inv.kardexFrom}
        onFromDateChange={(v) => {
          inv.setKardexFrom(v);
          inv.setKardexPage(1);
        }}
        toDate={inv.kardexTo}
        onToDateChange={(v) => {
          inv.setKardexTo(v);
          inv.setKardexPage(1);
        }}
        page={inv.kardexPage}
        hasNextPage={inv.kardexMovements.length >= 30}
        onPageChange={inv.setKardexPage}
        onClose={() => inv.setKardexProduct(null)}
      />
    </div>
  );
};
