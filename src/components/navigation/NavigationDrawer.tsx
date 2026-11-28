import React from 'react';
import {
  ActiveScreen,
  CompanyRecord,
  MasterTab,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { DrawerFooter } from './DrawerFooter';
import { DrawerHeader } from './DrawerHeader';
import { DrawerNavSection } from './DrawerNavSection';
import {
  ADMIN_SHORTCUT_ITEMS,
  getNavPermissions,
  getTesoreriaDropdownItems,
  getVentasDropdownItems,
  MASTER_DROPDOWN_ITEMS,
  NavMenuItem,
} from './navigation.config';

interface NavigationDrawerProps {
  isOpen: boolean;
  user: UserProfile;
  activeScreen: ActiveScreen;
  isCajaOpen: boolean;
  isDark?: boolean;
  companies?: CompanyRecord[];
  selectedCompanyId?: string;
  onSelectCompany?: (companyId: string) => void;
  onToggleDarkMode?: () => void;
  onChangePassword?: () => void;
  onClose: () => void;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab | MasterTab) => void;
  onLogout: () => void;
}

const GENERAL_ITEMS: NavMenuItem[] = [
  {
    id: 'general-home',
    label: 'Inicio / Panel Principal',
    screen: 'BIENVENIDO',
    iconKey: 'home',
  },
];

const MASTER_USERS_ITEMS: NavMenuItem[] = [
  {
    id: 'master-users',
    label: 'Gestión de Usuarios',
    screen: 'USUARIOS',
    iconKey: 'user-check',
  },
];

const CRM_ITEMS: NavMenuItem[] = [
  {
    id: 'crm-clients',
    label: 'Clientes CRM (Descuentos)',
    screen: 'CLIENTES',
    iconKey: 'users',
    iconClassName: 'text-blue-600 dark:text-blue-400',
  },
];

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  user,
  activeScreen,
  isCajaOpen,
  isDark = false,
  companies = [],
  selectedCompanyId = '',
  onSelectCompany,
  onToggleDarkMode,
  onChangePassword,
  onClose,
  onNavigate,
  onLogout,
}) => {
  if (!isOpen) return null;

  const { isMaster, isCrmOnly, isAdmin } = getNavPermissions(user.role);

  const handleNavigate = (
    screen: ActiveScreen,
    tab?: TesoreriaTab | MasterTab,
  ) => {
    onClose();
    onNavigate(screen, tab);
  };

  const ventasOnlyItems = getVentasDropdownItems(user.role).filter(
    (item) => item.screen !== 'CLIENTES',
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      <aside className="fixed inset-y-0 left-0 max-w-full flex">
        <div className="w-80 max-w-[85vw] bg-white dark:bg-slate-900 shadow-2xl flex flex-col border-r border-[#80AED8] dark:border-slate-800 animate-in slide-in-from-left duration-200">
          <DrawerHeader
            user={user}
            isMaster={isMaster}
            isCajaOpen={isCajaOpen}
            companies={companies}
            selectedCompanyId={selectedCompanyId}
            onSelectCompany={onSelectCompany}
            onClose={onClose}
          />

          <nav className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
            <DrawerNavSection
              title="General"
              items={GENERAL_ITEMS}
              activeScreen={activeScreen}
              onSelect={handleNavigate}
            />

            {isMaster ? (
              <>
                <DrawerNavSection
                  title="Gestión de Usuarios"
                  items={MASTER_USERS_ITEMS}
                  activeScreen={activeScreen}
                  onSelect={handleNavigate}
                />
                <DrawerNavSection
                  title="Control del Sistema (Master)"
                  items={MASTER_DROPDOWN_ITEMS}
                  activeScreen={activeScreen}
                  onSelect={handleNavigate}
                />
              </>
            ) : (
              <>
                {!isCrmOnly && (
                  <DrawerNavSection
                    title="Ventas & Facturación"
                    items={ventasOnlyItems}
                    activeScreen={activeScreen}
                    onSelect={handleNavigate}
                  />
                )}

                <DrawerNavSection
                  title="Fidelización & Clientes"
                  items={CRM_ITEMS}
                  activeScreen={activeScreen}
                  onSelect={handleNavigate}
                />

                {!isCrmOnly && (
                  <DrawerNavSection
                    title="Tesorería & Cajas"
                    items={getTesoreriaDropdownItems(user.role)}
                    activeScreen={activeScreen}
                    onSelect={handleNavigate}
                  />
                )}

                {isAdmin && (
                  <DrawerNavSection
                    title="Administración Comercial"
                    items={ADMIN_SHORTCUT_ITEMS}
                    activeScreen={activeScreen}
                    onSelect={handleNavigate}
                  />
                )}
              </>
            )}
          </nav>

          <DrawerFooter
            isDark={isDark}
            onToggleDarkMode={onToggleDarkMode}
            onChangePassword={
              onChangePassword
                ? () => {
                    onClose();
                    onChangePassword();
                  }
                : undefined
            }
            onLogout={() => {
              onClose();
              onLogout();
            }}
          />
        </div>
      </aside>
    </div>
  );
};
