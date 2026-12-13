import React, { Suspense, lazy } from 'react';
import { HomeView } from '../../modules/home/HomeView';
import {
  ActiveScreen,
  BranchType,
  CashOperationRecord,
  CashRegisterRecord,
  CategoryItem,
  CustomerItem,
  LoginResponse,
  MasterTab,
  ProductItem,
  TesoreriaTab,
} from '../../types/domain.types';

// Code-splitting: cada pantalla se descarga al visitarla por primera vez.
const AdminDashboardView = lazy(() =>
  import('../../modules/home/AdminDashboardView').then((m) => ({
    default: m.AdminDashboardView,
  })),
);
const ClientesView = lazy(() =>
  import('../../modules/crm/ClientesView').then((m) => ({
    default: m.ClientesView,
  })),
);
const NuevaVentaView = lazy(() =>
  import('../../modules/pos/NuevaVentaView').then((m) => ({
    default: m.NuevaVentaView,
  })),
);
const VentasPorUsuarioView = lazy(() =>
  import('../../modules/pos/VentasPorUsuarioView').then((m) => ({
    default: m.VentasPorUsuarioView,
  })),
);
const TesoreriaView = lazy(() =>
  import('../../modules/treasury/TesoreriaView').then((m) => ({
    default: m.TesoreriaView,
  })),
);
const MasterControlView = lazy(() =>
  import('../../modules/master/MasterControlView').then((m) => ({
    default: m.MasterControlView,
  })),
);
const MasterCompanyPickerView = lazy(() =>
  import('../../modules/master/MasterCompanyPickerView').then((m) => ({
    default: m.MasterCompanyPickerView,
  })),
);
const MasterCompanySettingsView = lazy(() =>
  import('../../modules/master/MasterCompanySettingsView').then((m) => ({
    default: m.MasterCompanySettingsView,
  })),
);
const UsuariosView = lazy(() =>
  import('../../modules/users/UsuariosView').then((m) => ({
    default: m.UsuariosView,
  })),
);
const ProductosView = lazy(() =>
  import('../../modules/products/ProductosView').then((m) => ({
    default: m.ProductosView,
  })),
);
const InventarioView = lazy(() =>
  import('../../modules/inventory/InventarioView').then((m) => ({
    default: m.InventarioView,
  })),
);

const ScreenFallback: React.FC = () => (
  <div className="flex items-center justify-center py-16 text-xs font-semibold text-[#1B5E91] dark:text-sky-300">
    Cargando…
  </div>
);

interface AppScreenRouterProps {
  session: LoginResponse;
  userBranch: BranchType;
  activeScreen: ActiveScreen;
  tesoreriaTab: TesoreriaTab;
  masterTab: MasterTab;
  products: ProductItem[];
  categories: CategoryItem[];
  registers: CashRegisterRecord[];
  operations: CashOperationRecord[];
  activeCashierRegister: CashRegisterRecord | null;
  isVentasSucursalOpen: boolean;
  selectedCustomerForSale: CustomerItem | null;
  consumidorFinalMode: boolean;
  autoCloseRegisterId: string | null;
  onChangeTesoreriaTab: (tab: TesoreriaTab) => void;
  onChangeMasterTab: (tab: MasterTab) => void;
  onSetAutoCloseRegisterId: (id: string | null) => void;
  onNavigate: (
    screen: ActiveScreen,
    tab?: TesoreriaTab | MasterTab,
    consumidorFinal?: boolean,
  ) => void;
  onSelectCustomerForSale: (customer: CustomerItem) => void;
  onSyncCatalog: () => void;
  onOpenRegister: (
    boxType: 'Ventas Sucursal' | 'Caja Consolidada',
    observations: string,
  ) => Promise<void>;
  onCloseRegister: (
    id: string,
    payload?: { declaredCash?: number; observations?: string },
  ) => Promise<void>;
  onRegisterOperation: (
    op: Omit<CashOperationRecord, 'id' | 'createdAt'>,
  ) => Promise<void>;
  onSaleCompleted: (amountPesos: number) => void;
}

export const AppScreenRouter: React.FC<AppScreenRouterProps> = ({
  session,
  userBranch,
  activeScreen,
  tesoreriaTab,
  masterTab,
  products,
  categories,
  registers,
  operations,
  activeCashierRegister,
  isVentasSucursalOpen,
  selectedCustomerForSale,
  consumidorFinalMode,
  autoCloseRegisterId,
  onChangeTesoreriaTab,
  onChangeMasterTab,
  onSetAutoCloseRegisterId,
  onNavigate,
  onSelectCustomerForSale,
  onSyncCatalog,
  onOpenRegister,
  onCloseRegister,
  onRegisterOperation,
  onSaleCompleted,
}) => {
  const { role } = session.user;

  return (
    <Suspense fallback={<ScreenFallback />}>
      {activeScreen === 'BIENVENIDO' &&
        (role === 'ADMIN' ? (
          <AdminDashboardView
            token={session.accessToken}
            user={session.user}
            onNavigate={onNavigate}
          />
        ) : role === 'MASTER' ? (
          <MasterCompanyPickerView
            token={session.accessToken}
            onNavigate={onNavigate}
          />
        ) : (
          <HomeView
            user={session.user}
            onNavigate={onNavigate}
            isCajaOpen={isVentasSucursalOpen}
            activeRegister={activeCashierRegister}
            onOpenCaja={() => onNavigate('APERTURA_CAJA', 'ABRIR_CAJA')}
            onCloseCaja={() => {
              if (activeCashierRegister) {
                onSetAutoCloseRegisterId(activeCashierRegister.id);
              }
              onNavigate('APERTURA_CAJA', 'CAJAS');
            }}
          />
        ))}

      {activeScreen === 'CLIENTES' && role !== 'MASTER' && (
        <ClientesView
          token={session.accessToken}
          canSell={role === 'CASHIER'}
          userBranch={userBranch}
          isBranchLocked={role !== 'ADMIN'}
          onSelectCustomerForSale={onSelectCustomerForSale}
        />
      )}

      {activeScreen === 'VENTAS_USUARIOS' &&
        role !== 'CRM' &&
        role !== 'MASTER' && (
          <VentasPorUsuarioView
            token={session.accessToken}
            user={session.user}
          />
        )}

      {activeScreen === 'USUARIOS' &&
        (role === 'ADMIN' || role === 'MASTER') && (
          <UsuariosView token={session.accessToken} currentUserRole={role} />
        )}

      {activeScreen === 'PRODUCTOS' && role === 'ADMIN' && (
        <ProductosView
          token={session.accessToken}
          onProductUpdated={onSyncCatalog}
        />
      )}

      {activeScreen === 'INVENTARIO' &&
        (role === 'ADMIN' || role === 'MASTER') && (
          <InventarioView
            token={session.accessToken}
            onInventoryUpdated={onSyncCatalog}
          />
        )}

      {activeScreen === 'NUEVA_VENTA' && role === 'CASHIER' && (
        <NuevaVentaView
          token={session.accessToken}
          user={session.user}
          products={products}
          categories={categories}
          preselectedCustomer={selectedCustomerForSale}
          consumidorFinalMode={consumidorFinalMode}
          isCajaOpen={isVentasSucursalOpen}
          onOpenCajaQuick={() => {
            void onOpenRegister(
              'Ventas Sucursal',
              'Apertura rápida desde POS Nueva Venta',
            );
          }}
          onGoToClientes={() => onNavigate('CLIENTES')}
          onSaleCompleted={onSaleCompleted}
          onCancel={() => onNavigate('BIENVENIDO')}
        />
      )}

      {activeScreen === 'APERTURA_CAJA' &&
        role !== 'CRM' &&
        role !== 'MASTER' && (
          <TesoreriaView
            token={session.accessToken}
            user={session.user}
            activeTab={tesoreriaTab}
            onChangeTab={onChangeTesoreriaTab}
            registers={registers}
            operations={operations}
            onOpenRegister={onOpenRegister}
            onCloseRegister={onCloseRegister}
            onRegisterOperation={onRegisterOperation}
            autoOpenCloseRegisterId={autoCloseRegisterId}
            onClearAutoOpenClose={() => onSetAutoCloseRegisterId(null)}
          />
        )}

      {activeScreen === 'MASTER_CONTROL' && role === 'MASTER' && (
        <MasterControlView
          token={session.accessToken}
          activeTab={masterTab}
          onChangeTab={onChangeMasterTab}
          onNavigate={onNavigate}
        />
      )}

      {activeScreen === 'MASTER_COMPANY_SETTINGS' && role === 'MASTER' && (
        <MasterCompanySettingsView
          token={session.accessToken}
          onNavigate={onNavigate}
        />
      )}
    </Suspense>
  );
};
