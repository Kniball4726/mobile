import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import {
  ActiveScreen,
  CashOperationRecord,
  CashRegisterRecord,
  CategoryItem,
  CustomerItem,
  LoginResponse,
  MasterTab,
  ProductItem,
  TesoreriaTab,
} from './types/domain.types';
import { CatalogApi, TreasuryApi } from './services/api.service';
import { JustiTopbar } from './components/navigation/JustiTopbar';
import { LoginView } from './modules/auth/LoginView';
import { HomeView } from './modules/home/HomeView';
import { useAuthSession } from './hooks/useAuthSession';
import { useNetworkStatus } from './hooks/useNetworkStatus';
import { useTheme } from './hooks/useTheme';

// Code-splitting: cada pantalla se descarga al visitarla por primera vez.
const AdminDashboardView = lazy(() =>
  import('./modules/home/AdminDashboardView').then((m) => ({ default: m.AdminDashboardView })),
);
const ClientesView = lazy(() =>
  import('./modules/crm/ClientesView').then((m) => ({ default: m.ClientesView })),
);
const NuevaVentaView = lazy(() =>
  import('./modules/pos/NuevaVentaView').then((m) => ({ default: m.NuevaVentaView })),
);
const VentasPorUsuarioView = lazy(() =>
  import('./modules/pos/VentasPorUsuarioView').then((m) => ({ default: m.VentasPorUsuarioView })),
);
const TesoreriaView = lazy(() =>
  import('./modules/treasury/TesoreriaView').then((m) => ({ default: m.TesoreriaView })),
);
const MasterControlView = lazy(() =>
  import('./modules/master/MasterControlView').then((m) => ({ default: m.MasterControlView })),
);
const UsuariosView = lazy(() =>
  import('./modules/users/UsuariosView').then((m) => ({ default: m.UsuariosView })),
);
const ProductosView = lazy(() =>
  import('./modules/products/ProductosView').then((m) => ({ default: m.ProductosView })),
);
const JustiHelpBot = lazy(() =>
  import('./components/help-bot/JustiHelpBot').then((m) => ({ default: m.JustiHelpBot })),
);

const ScreenFallback: React.FC = () => (
  <div className="flex items-center justify-center py-16 text-xs font-semibold text-[#1B5E91] dark:text-sky-300">
    Cargando…
  </div>
);

const CATALOG_CACHE_KEY = 'justi_pos_catalog_cache_v1';
const REGISTERS_STORAGE_KEY = 'justi_pos_registers_v1';

export const App: React.FC = () => {
  const { isDark, toggleDarkMode } = useTheme();
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('BIENVENIDO');
  const { session, handleLoginSuccess, handleLogout } =
    useAuthSession(setActiveScreen);
  const { isOnline, pendingCount, syncNow } = useNetworkStatus();

  const [tesoreriaTab, setTesoreriaTab] = useState<TesoreriaTab>('CAJAS');
  const [masterTab, setMasterTab] = useState<MasterTab>('EMPRESAS');
  const [autoCloseRegisterId, setAutoCloseRegisterId] = useState<string | null>(null);
  const [consumidorFinalMode, setConsumidorFinalMode] =
    useState<boolean>(false);
  const [selectedCustomerForSale, setSelectedCustomerForSale] =
    useState<CustomerItem | null>(null);

  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    try {
      const cached = localStorage.getItem(CATALOG_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        return parsed.categories || [];
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [products, setProducts] = useState<ProductItem[]>(() => {
    try {
      const cached = localStorage.getItem(CATALOG_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        return parsed.products || [];
      }
    } catch {
      // ignore
    }
    return [];
  });

  // Auto-sincronización de ventas offline al volver la conexión
  useEffect(() => {
    if (isOnline && session?.accessToken && pendingCount > 0) {
      syncNow(session.accessToken);
    }
  }, [isOnline, session?.accessToken, pendingCount, syncNow]);

  // Estado de Cajas de Tesorería
  const [registers, setRegisters] = useState<CashRegisterRecord[]>(() => {
    try {
      const saved = localStorage.getItem(REGISTERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [operations, setOperations] = useState<CashOperationRecord[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(REGISTERS_STORAGE_KEY, JSON.stringify(registers));
    } catch {
      // ignore
    }
  }, [registers]);

  const syncCatalog = useCallback(async (token: string) => {
    try {
      const delta = await CatalogApi.syncDelta(token);
      setCategories(delta.categories);
      setProducts(delta.products);
      localStorage.setItem(
        CATALOG_CACHE_KEY,
        JSON.stringify({
          categories: delta.categories,
          products: delta.products,
          syncedAt: delta.serverTimestamp,
        }),
      );
    } catch {
      // Si está offline, conserva el catálogo cacheado en localStorage
    }
  }, []);

  const userBranch = session?.user.branch || 'LOCALES';

  const syncTreasury = useCallback(
    async (token: string) => {
      try {
        const [remoteRegisters, remoteOps] = await Promise.all([
          TreasuryApi.listRegisters(token, userBranch),
          TreasuryApi.listOperations(token, userBranch),
        ]);
        if (remoteRegisters.length > 0) {
          setRegisters(remoteRegisters);
        } else {
          setRegisters([]);
        }
        setOperations(remoteOps);
      } catch {
        // Si está offline, conserva el estado de caja cacheado en localStorage
      }
    },
    [userBranch],
  );

  useEffect(() => {
    if (session?.accessToken && session.user.role !== 'CRM') {
      syncCatalog(session.accessToken);
      syncTreasury(session.accessToken);
    }
  }, [session?.accessToken, session?.user.role, syncCatalog, syncTreasury]);

  const handleNavigate = (
    screen: ActiveScreen,
    tab?: TesoreriaTab | MasterTab,
    consumidorFinal?: boolean,
  ) => {
    if (
      session?.user.role === 'CRM' &&
      (screen === 'NUEVA_VENTA' || screen === 'APERTURA_CAJA')
    ) {
      setActiveScreen('CLIENTES');
      return;
    }
    if (session?.user.role === 'ADMIN' && screen === 'NUEVA_VENTA') {
      setActiveScreen('BIENVENIDO');
      return;
    }
    setActiveScreen(screen);
    if (tab) {
      if (
        tab === 'EMPRESAS' ||
        tab === 'INTEGRACIONES' ||
        tab === 'SEGURIDAD' ||
        tab === 'AUDITORIA'
      ) {
        setMasterTab(tab);
      } else {
        setTesoreriaTab(tab as TesoreriaTab);
      }
    }
    if (typeof consumidorFinal === 'boolean') {
      setConsumidorFinalMode(consumidorFinal);
      if (consumidorFinal) {
        setSelectedCustomerForSale(null);
      }
    }
  };

  const isVentasSucursalOpen = registers.some((r) => {
    if (r.status !== 'ABIERTA' || r.boxType !== 'Ventas Sucursal') return false;
    if (session?.user.role === 'CASHIER') {
      return (
        !r.userId ||
        r.userId === session.user.id ||
        r.userFullName === session.user.fullName
      );
    }
    return true;
  });

  const activeCashierRegister = registers.find((r) => {
    if (r.status !== 'ABIERTA' || r.boxType !== 'Ventas Sucursal') return false;
    if (session?.user.role === 'CASHIER') {
      return (
        !r.userId ||
        r.userId === session.user.id ||
        r.userFullName === session.user.fullName
      );
    }
    return true;
  }) || null;

  const handleOpenRegister = async (
    boxType: 'Ventas Sucursal' | 'Caja Consolidada',
    observations: string,
  ) => {
    if (session?.accessToken) {
      try {
        const created = await TreasuryApi.openRegister(session.accessToken, {
          boxType,
          branch: userBranch,
          observations,
        });
        setRegisters((prev) => [created, ...prev]);
        await syncTreasury(session.accessToken);
        return;
      } catch (err: unknown) {
        console.error('Error al abrir caja en backend:', err);
        alert(
          err instanceof Error
            ? `Error al abrir caja: ${err.message}`
            : 'No se pudo abrir la caja en el servidor.',
        );
        return;
      }
    }
    const newReg: CashRegisterRecord = {
      id: `caja-${Date.now()}`,
      userId: session?.user.id,
      userFullName: session?.user.fullName || 'Operador',
      branch: userBranch,
      boxType,
      openedAt: new Date().toLocaleString('es-AR'),
      closedAt: null,
      status: 'ABIERTA',
      initialBalance: 0,
      currentBalance: 0,
      observations,
    };
    setRegisters((prev) => [newReg, ...prev]);
  };

  const handleCloseRegister = async (
    id: string,
    payload?: { declaredCash?: number; observations?: string },
  ) => {
    if (session?.accessToken) {
      try {
        const closed = await TreasuryApi.closeRegister(
          session.accessToken,
          id,
          payload,
        );
        setRegisters((prev) => prev.map((r) => (r.id === id ? closed : r)));
        await syncTreasury(session.accessToken);
        return;
      } catch (err: unknown) {
        console.error('Error al cerrar caja en backend:', err);
        alert(
          err instanceof Error
            ? `Error al cerrar caja: ${err.message}`
            : 'No se pudo realizar el cierre de caja en el servidor.',
        );
        return;
      }
    }
    setRegisters((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'CERRADA',
              closedAt: new Date().toLocaleString('es-AR'),
            }
          : r,
      ),
    );
  };

  const handleRegisterOperation = async (
    op: Omit<CashOperationRecord, 'id' | 'createdAt'>,
  ) => {
    if (session?.accessToken) {
      try {
        const createdOp = await TreasuryApi.createOperation(
          session.accessToken,
          op,
        );
        setOperations((prev) => [createdOp, ...prev]);
        await syncTreasury(session.accessToken);
        return;
      } catch {
        // Fallback local si el backend está offline
      }
    }
    const record: CashOperationRecord = {
      ...op,
      id: `op-${Date.now()}`,
      createdAt: new Date().toLocaleString('es-AR'),
    };
    setOperations((prev) => [record, ...prev]);

    setRegisters((prev) =>
      prev.map((r) => {
        if (r.status !== 'ABIERTA') return r;
        const delta =
          op.type === 'INGRESO_EXTRAORDINARIO' ? op.amount : -op.amount;
        return {
          ...r,
          currentBalance: Number((r.currentBalance + delta).toFixed(2)),
        };
      }),
    );
  };

  const handleSaleCompleted = (amountPesos: number) => {
    setRegisters((prev) =>
      prev.map((r) =>
        r.status === 'ABIERTA' && r.boxType === 'Ventas Sucursal'
          ? {
              ...r,
              currentBalance: Number(
                (r.currentBalance + amountPesos).toFixed(2),
              ),
            }
          : r,
      ),
    );
  };

  if (!session) {
    return (
      <LoginView
        onLoginSuccess={handleLoginSuccess}
        isDark={isDark}
        onToggleDarkMode={toggleDarkMode}
      />
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#E8F2FC] dark:bg-slate-900 transition-colors duration-200">
      <JustiTopbar
        token={session.accessToken}
        user={session.user}
        activeScreen={activeScreen}
        tesoreriaTab={tesoreriaTab}
        isCajaOpen={isVentasSucursalOpen}
        isDark={isDark}
        onToggleDarkMode={toggleDarkMode}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <Suspense fallback={<ScreenFallback />}>
        {activeScreen === 'BIENVENIDO' && (
          session.user.role === 'ADMIN' ? (
            <AdminDashboardView
              token={session.accessToken}
              user={session.user}
              onNavigate={handleNavigate}
            />
          ) : (
            <HomeView
              user={session.user}
              onNavigate={handleNavigate}
              isCajaOpen={isVentasSucursalOpen}
              activeRegister={activeCashierRegister}
              onOpenCaja={() => handleNavigate('APERTURA_CAJA', 'ABRIR_CAJA')}
              onCloseCaja={() => {
                if (activeCashierRegister) {
                  setAutoCloseRegisterId(activeCashierRegister.id);
                }
                handleNavigate('APERTURA_CAJA', 'CAJAS');
              }}
            />
          )
        )}

        {activeScreen === 'CLIENTES' && session.user.role !== 'MASTER' && (
          <ClientesView
            token={session.accessToken}
            canSell={session.user.role === 'CASHIER'}
            userBranch={userBranch}
            isBranchLocked={session.user.role !== 'ADMIN'}
            onSelectCustomerForSale={(customer) => {
              if (session.user.role !== 'CASHIER') {
                return;
              }
              setSelectedCustomerForSale(customer);
              setConsumidorFinalMode(false);
              setActiveScreen('NUEVA_VENTA');
            }}
          />
        )}

        {activeScreen === 'VENTAS_USUARIOS' &&
          session.user.role !== 'CRM' &&
          session.user.role !== 'MASTER' && (
            <VentasPorUsuarioView
              token={session.accessToken}
              user={session.user}
            />
          )}

        {activeScreen === 'USUARIOS' &&
          (session.user.role === 'ADMIN' || session.user.role === 'MASTER') && (
            <UsuariosView
              token={session.accessToken}
              currentUserRole={session.user.role}
            />
          )}

        {activeScreen === 'PRODUCTOS' &&
          session.user.role === 'ADMIN' && (
            <ProductosView
              token={session.accessToken}
              onProductUpdated={() => syncCatalog(session.accessToken)}
            />
          )}

        {activeScreen === 'NUEVA_VENTA' &&
          session.user.role === 'CASHIER' && (
          <NuevaVentaView
            token={session.accessToken}
            user={session.user}
            products={products}
            categories={categories}
            preselectedCustomer={selectedCustomerForSale}
            consumidorFinalMode={consumidorFinalMode}
            isCajaOpen={isVentasSucursalOpen}
            onOpenCajaQuick={() => {
              handleOpenRegister(
                'Ventas Sucursal',
                'Apertura rápida desde POS Nueva Venta',
              );
            }}
            onGoToClientes={() => setActiveScreen('CLIENTES')}
            onSaleCompleted={handleSaleCompleted}
            onCancel={() => handleNavigate('BIENVENIDO')}
          />
        )}

        {activeScreen === 'APERTURA_CAJA' &&
          session.user.role !== 'CRM' &&
          session.user.role !== 'MASTER' && (
            <TesoreriaView
              token={session.accessToken}
              user={session.user}
              activeTab={tesoreriaTab}
              onChangeTab={setTesoreriaTab}
              registers={registers}
              operations={operations}
              onOpenRegister={handleOpenRegister}
              onCloseRegister={handleCloseRegister}
              onRegisterOperation={handleRegisterOperation}
              autoOpenCloseRegisterId={autoCloseRegisterId}
              onClearAutoOpenClose={() => setAutoCloseRegisterId(null)}
            />
          )}

        {activeScreen === 'MASTER_CONTROL' &&
          session.user.role === 'MASTER' && (
            <MasterControlView
              token={session.accessToken}
              activeTab={masterTab}
              onChangeTab={setMasterTab}
            />
          )}
        </Suspense>
      </main>

      {/* Asistente interactivo por roles JustiBot */}
      <Suspense fallback={null}>
        <JustiHelpBot user={session.user} onNavigate={handleNavigate} />
      </Suspense>
    </div>
  );
};
