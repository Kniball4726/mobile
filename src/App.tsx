import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppScreenRouter } from './components/layout/AppScreenRouter';
import { JustiTopbar } from './components/navigation/JustiTopbar';
import { useBranding } from './context/BrandingContext';
import { readScreenFromHash, useAppNavigation } from './hooks/useAppNavigation';
import { useAuthSession } from './hooks/useAuthSession';
import { useCatalogSync } from './hooks/useCatalogSync';
import { useNetworkStatus } from './hooks/useNetworkStatus';
import { useTheme } from './hooks/useTheme';
import { useTreasuryState } from './hooks/useTreasuryState';
import { LoginView } from './modules/auth/LoginView';
import { ActiveScreen, LoginResponse } from './types/domain.types';
import { subscribeCompanyChange } from './utils/tenant-events';

const JustiHelpBot = lazy(() =>
  import('./components/help-bot/JustiHelpBot').then((m) => ({
    default: m.JustiHelpBot,
  })),
);

export const App: React.FC = () => {
  const { isDark, toggleDarkMode } = useTheme();
  const { reloadBranding, resetToDefault } = useBranding();
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>(() =>
    readScreenFromHash(),
  );
  const { session, handleLoginSuccess, handleLogout, handleTokensUpdated } =
    useAuthSession(setActiveScreen);
  const { isOnline, pendingCount, syncNow } = useNetworkStatus();

  const userBranch = session?.user.branch || 'LOCALES';
  const { categories, products, syncCatalog } = useCatalogSync();
  const {
    registers,
    operations,
    activeCashierRegister,
    isVentasSucursalOpen,
    syncTreasury,
    handleOpenRegister,
    handleCloseRegister,
    handleRegisterOperation,
    handleSaleCompleted,
  } = useTreasuryState(session, userBranch);

  const navigation = useAppNavigation(
    activeScreen,
    setActiveScreen,
    session?.user.role,
  );

  const onLoginSuccessWithBranding = (newSession: LoginResponse) => {
    if (newSession.user.role !== 'MASTER' && newSession.user.companyId) {
      void reloadBranding(newSession.user.companyId);
    }
    handleLoginSuccess(newSession);
  };

  const onLogoutWithBranding = () => {
    resetToDefault();
    handleLogout();
  };

  // Auto-sincronización de ventas offline al volver la conexión
  useEffect(() => {
    if (isOnline && session?.accessToken && pendingCount > 0) {
      syncNow(session.accessToken);
    }
  }, [isOnline, session?.accessToken, pendingCount, syncNow]);

  useEffect(() => {
    if (!session) {
      resetToDefault();
      return;
    }
    if (session.user.role !== 'MASTER' && session.user.companyId) {
      void reloadBranding(session.user.companyId);
    }
    if (session.accessToken && session.user.role !== 'CRM') {
      syncCatalog(session.accessToken);
      syncTreasury(session.accessToken);
    }
  }, [
    session?.accessToken,
    session?.user.role,
    session?.user.companyId,
    syncCatalog,
    syncTreasury,
    reloadBranding,
    resetToDefault,
  ]);

  useEffect(() => {
    if (!session?.accessToken || session.user.role !== 'MASTER') return;
    return subscribeCompanyChange(() => {
      void syncCatalog(session.accessToken, true);
      void syncTreasury(session.accessToken);
    });
  }, [session?.accessToken, session?.user.role, syncCatalog, syncTreasury]);

  if (!session) {
    return (
      <LoginView
        onLoginSuccess={onLoginSuccessWithBranding}
        isDark={isDark}
        onToggleDarkMode={toggleDarkMode}
      />
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F7FBFF] dark:bg-slate-900 transition-colors duration-200">
      <a className="justi-skip-link" href="#app-main">
        Saltar al contenido principal
      </a>
      <JustiTopbar
        token={session.accessToken}
        user={session.user}
        activeScreen={navigation.activeScreen}
        tesoreriaTab={navigation.tesoreriaTab}
        isCajaOpen={isVentasSucursalOpen}
        isDark={isDark}
        onToggleDarkMode={toggleDarkMode}
        onTokensUpdated={handleTokensUpdated}
        onNavigate={navigation.handleNavigate}
        onCloseCaja={() => {
          if (activeCashierRegister) {
            navigation.setAutoCloseRegisterId(activeCashierRegister.id);
          }
          navigation.handleNavigate('APERTURA_CAJA', 'CAJAS');
        }}
        onLogout={onLogoutWithBranding}
      />

      <main id="app-main" className="justi-main-content flex-1" tabIndex={-1}>
        <ErrorBoundary onResetHome={() => navigation.handleNavigate('BIENVENIDO')}>
          <AppScreenRouter
            session={session}
            userBranch={userBranch}
            activeScreen={navigation.activeScreen}
            tesoreriaTab={navigation.tesoreriaTab}
            masterTab={navigation.masterTab}
            products={products}
            categories={categories}
            registers={registers}
            operations={operations}
            activeCashierRegister={activeCashierRegister}
            isVentasSucursalOpen={isVentasSucursalOpen}
            selectedCustomerForSale={navigation.selectedCustomerForSale}
            consumidorFinalMode={navigation.consumidorFinalMode}
            autoCloseRegisterId={navigation.autoCloseRegisterId}
            onChangeTesoreriaTab={navigation.setTesoreriaTab}
            onChangeMasterTab={navigation.setMasterTab}
            onSetAutoCloseRegisterId={navigation.setAutoCloseRegisterId}
            onNavigate={navigation.handleNavigate}
            onSelectCustomerForSale={navigation.selectCustomerForSale}
            onSyncCatalog={() => syncCatalog(session.accessToken)}
            onOpenRegister={handleOpenRegister}
            onCloseRegister={handleCloseRegister}
            onRegisterOperation={handleRegisterOperation}
            onSaleCompleted={handleSaleCompleted}
          />
        </ErrorBoundary>
      </main>

      {/* Asistente interactivo por roles JustiBot */}
      <Suspense fallback={null}>
        <JustiHelpBot
          user={session.user}
          onNavigate={navigation.handleNavigate}
        />
      </Suspense>
    </div>
  );
};
