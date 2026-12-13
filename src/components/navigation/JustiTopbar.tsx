import React, { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { useBranding } from '../../context/BrandingContext';
import { useMasterCompanies } from '../../hooks/useMasterCompanies';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import {
  ActiveScreen,
  MasterTab,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { BrandLogo } from './BrandLogo';
import { ChangePasswordModal } from './ChangePasswordModal';
import { DesktopNavMenus, OpenTopbarMenu } from './DesktopNavMenus';
import { MobileBottomNav } from './MobileBottomNav';
import { getNavPermissions } from './navigation.config';
import { NavigationDrawer } from './NavigationDrawer';
import { NetworkStatusBadge } from './NetworkStatusBadge';
import { EnvironmentStatusBadge } from './EnvironmentStatusBadge';
import { TenantSwitcher } from './TenantSwitcher';
import { UserMenuDropdown } from './UserMenuDropdown';

export interface JustiTopbarProps {
  token?: string;
  user: UserProfile;
  activeScreen: ActiveScreen;
  tesoreriaTab: TesoreriaTab;
  isCajaOpen: boolean;
  isDark?: boolean;
  onToggleDarkMode?: () => void;
  onTokensUpdated?: (tokens: {
    accessToken: string;
    refreshToken: string;
  }) => void;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab | MasterTab) => void;
  onCloseCaja?: () => void;
  onLogout: () => void;
}

export const JustiTopbar: React.FC<JustiTopbarProps> = ({
  token,
  user,
  activeScreen,
  isCajaOpen,
  isDark = false,
  onToggleDarkMode,
  onTokensUpdated,
  onNavigate,
  onCloseCaja,
  onLogout,
}) => {
  const { branding } = useBranding();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isChangePwdOpen, setIsChangePwdOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenTopbarMenu>(null);
  const { isOnline, pendingCount, isSyncing, syncNow } = useNetworkStatus();
  const navRef = useRef<HTMLDivElement | null>(null);

  const { isMaster } = getNavPermissions(user.role);
  const { companies, selectedCompanyId, selectCompany } = useMasterCompanies({
    token,
    enabled: isMaster,
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDrawerOpen(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className="justi-topbar sticky top-0 z-40 px-2 py-1.5 select-none shadow-sm"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-1.5">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              aria-expanded={isDrawerOpen}
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="p-1.5 rounded-md hover:bg-white/15 text-white flex items-center justify-center transition active:scale-95"
              title="Abrir menú de navegación"
              aria-label="Menú principal"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onNavigate('BIENVENIDO');
              }}
              className="flex items-center gap-2 rounded px-1.5 py-0.5 hover:bg-white/10 transition-colors"
              aria-label="Ir al inicio"
              title={
                isMaster
                  ? 'Ir a Inicio - JustiMobile Master'
                  : `Ir a Inicio - ${branding.companyName || 'JustiMobile POS'}`
              }
            >
              <BrandLogo isMaster={isMaster} variant="topbar" />
            </button>

            {isMaster && (
              <TenantSwitcher
                companies={companies}
                selectedCompanyId={selectedCompanyId}
                onSelectCompany={selectCompany}
                variant="compact"
              />
            )}

            <DesktopNavMenus
              user={user}
              activeScreen={activeScreen}
              isCajaOpen={isCajaOpen}
              openMenu={openMenu}
              onSetOpenMenu={setOpenMenu}
              onNavigate={onNavigate}
              onCloseCaja={onCloseCaja}
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isMaster && <EnvironmentStatusBadge />}
            <NetworkStatusBadge
              user={user}
              isMaster={isMaster}
              isOnline={isOnline}
              pendingCount={pendingCount}
              isSyncing={isSyncing}
              token={token}
              onSyncNow={syncNow}
            />

            {onToggleDarkMode && (
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="p-1 sm:p-1.5 rounded-md hover:bg-white/15 text-white flex items-center justify-center transition active:scale-90"
                title={isDark ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
                aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-amber-300 animate-in spin-in-90 duration-200" />
                ) : (
                  <Moon className="h-4 w-4 text-white/90" />
                )}
              </button>
            )}

            <UserMenuDropdown
              user={user}
              isOpen={openMenu === 'USER'}
              onToggle={() =>
                setOpenMenu(openMenu === 'USER' ? null : 'USER')
              }
              onClose={() => setOpenMenu(null)}
              onChangePassword={token ? () => setIsChangePwdOpen(true) : undefined}
              onLogout={onLogout}
            />
          </div>
        </div>
      </header>

      <NavigationDrawer
        isOpen={isDrawerOpen}
        user={user}
        activeScreen={activeScreen}
        isCajaOpen={isCajaOpen}
        isDark={isDark}
        companies={companies}
        selectedCompanyId={selectedCompanyId}
        onSelectCompany={selectCompany}
        onToggleDarkMode={onToggleDarkMode}
        onChangePassword={token ? () => setIsChangePwdOpen(true) : undefined}
        onClose={() => setIsDrawerOpen(false)}
        onNavigate={onNavigate}
        onCloseCaja={onCloseCaja}
        onLogout={onLogout}
      />

      <ChangePasswordModal
        isOpen={isChangePwdOpen}
        token={token}
        userEmail={user.email}
        onTokensUpdated={onTokensUpdated}
        onClose={() => setIsChangePwdOpen(false)}
      />

      <MobileBottomNav
        user={user}
        activeScreen={activeScreen}
        onNavigate={onNavigate}
      />
    </>
  );
};
