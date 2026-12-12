import React from 'react';
import {
  Building2,
  ChevronDown,
  FileText,
  Layers,
  LineChart,
  Package,
  ShieldAlert,
  Tag,
  Users,
} from 'lucide-react';
import {
  ActiveScreen,
  MasterTab,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import {
  ADMIN_SHORTCUT_ITEMS,
  getNavPermissions,
  getTesoreriaDropdownItems,
  getVentasDropdownItems,
  MASTER_DROPDOWN_ITEMS,
  NavMenuItem,
} from './navigation.config';

export type OpenTopbarMenu = 'VENTAS' | 'TESORERIA' | 'MASTER' | 'USER' | null;

interface DesktopNavMenusProps {
  user: UserProfile;
  activeScreen: ActiveScreen;
  isCajaOpen?: boolean;
  openMenu: OpenTopbarMenu;
  onSetOpenMenu: (menu: OpenTopbarMenu) => void;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab | MasterTab) => void;
  onCloseCaja?: () => void;
}

function renderMasterItemIcon(iconKey?: NavMenuItem['iconKey']) {
  switch (iconKey) {
    case 'building':
      return <Building2 className="h-3.5 w-3.5 text-blue-500" />;
    case 'layers':
      return <Layers className="h-3.5 w-3.5 text-emerald-500" />;
    case 'shield-alert':
      return <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />;
    case 'file-text':
      return <FileText className="h-3.5 w-3.5 text-indigo-500" />;
    default:
      return null;
  }
}

function renderAdminIcon(iconKey?: NavMenuItem['iconKey']) {
  switch (iconKey) {
    case 'line-chart':
      return <LineChart className="mr-1 h-3.5 w-3.5 text-amber-300" />;
    case 'tag':
      return <Tag className="mr-1 h-3.5 w-3.5" />;
    case 'package':
      return <Package className="mr-1 h-3.5 w-3.5" />;
    case 'user-check':
      return <Users className="mr-1 h-3.5 w-3.5" />;
    default:
      return null;
  }
}

interface DropdownMenuProps {
  label: React.ReactNode;
  isOpen: boolean;
  isActive: boolean;
  widthClass?: string;
  items: NavMenuItem[];
  showIcons?: boolean;
  onToggle: () => void;
  onSelect: (item: NavMenuItem) => void;
}

const TopbarDropdown: React.FC<DropdownMenuProps> = ({
  label,
  isOpen,
  isActive,
  widthClass = 'w-52',
  items,
  showIcons = false,
  onToggle,
  onSelect,
}) => (
  <div className="relative">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-haspopup="true"
      aria-current={isActive ? 'page' : undefined}
      className={`justi-nav-pill text-xs px-2.5 ${
        isOpen || isActive ? 'justi-nav-pill-active' : ''
      }`}
    >
      {label}
      <ChevronDown className="ml-1 h-3.5 w-3.5" />
    </button>

    {isOpen && (
      <div
        className={`absolute left-0 mt-1 ${widthClass} rounded border border-[#9CC2E5] dark:border-slate-700 bg-[#F5FAFF] dark:bg-slate-800 py-1 shadow-xl z-50`}
      >
        {items.map((item) => (
          <React.Fragment key={item.id}>
            {item.dividerBefore && (
              <div className="my-0.5 border-t border-slate-300 dark:border-slate-700 mx-2" />
            )}
            <button
              type="button"
              onClick={() => onSelect(item)}
              className={`${
                showIcons ? 'flex items-center gap-2' : 'block'
              } w-full px-3.5 py-2 text-left text-xs font-semibold ${
                item.action === 'CLOSE_REGISTER'
                  ? 'text-rose-600 dark:text-rose-400 bg-rose-50/60 dark:bg-rose-950/25 hover:bg-rose-100 dark:hover:bg-rose-900/40 font-bold'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-[#D9ECFB] dark:hover:bg-slate-700 hover:text-[#1B5E91] dark:hover:text-blue-300'
              }`}
            >
              {showIcons && renderMasterItemIcon(item.iconKey)}
              <span>{item.label}</span>
            </button>
          </React.Fragment>
        ))}
      </div>
    )}
  </div>
);

export const DesktopNavMenus: React.FC<DesktopNavMenusProps> = ({
  user,
  activeScreen,
  isCajaOpen = false,
  openMenu,
  onSetOpenMenu,
  onNavigate,
  onCloseCaja,
}) => {
  const { isMaster, isCrmOnly, canOperateCash, isAdmin } = getNavPermissions(
    user.role,
  );

  const navigateAndClose = (
    screen: ActiveScreen,
    tab?: TesoreriaTab | MasterTab,
  ) => {
    onSetOpenMenu(null);
    onNavigate(screen, tab);
  };

  const handleSelectDropdownItem = (item: NavMenuItem) => {
    onSetOpenMenu(null);
    if (item.action === 'CLOSE_REGISTER') {
      if (onCloseCaja) {
        onCloseCaja();
      } else {
        onNavigate('APERTURA_CAJA', 'CAJAS');
      }
      return;
    }
    onNavigate(item.screen, item.tab);
  };

  return (
    <nav
      aria-label="Navegación principal"
      className="hidden md:flex items-center gap-1 ml-1"
    >
      {!isAdmin && (
        <button
          type="button"
          onClick={() => navigateAndClose('BIENVENIDO')}
          aria-current={activeScreen === 'BIENVENIDO' ? 'page' : undefined}
          className={`justi-nav-pill text-xs px-2.5 ${
            activeScreen === 'BIENVENIDO' ? 'justi-nav-pill-active' : ''
          }`}
        >
          Inicio
        </button>
      )}

      {isMaster ? (
        <>
          <button
            type="button"
            onClick={() => navigateAndClose('USUARIOS')}
            aria-current={activeScreen === 'USUARIOS' ? 'page' : undefined}
            className={`justi-nav-pill text-xs px-2.5 ${
              activeScreen === 'USUARIOS' ? 'justi-nav-pill-active' : ''
            }`}
          >
            <Users className="mr-1 h-3.5 w-3.5" />
            <span>Gestión de Usuarios</span>
          </button>

          <TopbarDropdown
            label={
              <>
                <ShieldAlert className="mr-1 h-3.5 w-3.5 text-amber-300" />
                <span>Control Master</span>
              </>
            }
            isOpen={openMenu === 'MASTER'}
            isActive={activeScreen === 'MASTER_CONTROL'}
            widthClass="w-60"
            items={MASTER_DROPDOWN_ITEMS}
            showIcons
            onToggle={() =>
              onSetOpenMenu(openMenu === 'MASTER' ? null : 'MASTER')
            }
            onSelect={(item) => navigateAndClose(item.screen, item.tab)}
          />
        </>
      ) : isCrmOnly ? (
        <button
          type="button"
          onClick={() => navigateAndClose('CLIENTES')}
          aria-current={activeScreen === 'CLIENTES' ? 'page' : undefined}
          className={`justi-nav-pill text-xs px-2.5 ${
            activeScreen === 'CLIENTES' ? 'justi-nav-pill-active' : ''
          }`}
        >
          <span>Clientes (CRM)</span>
        </button>
      ) : (
        <>
          <TopbarDropdown
            label={<span>Ventas-Cobros</span>}
            isOpen={openMenu === 'VENTAS'}
            isActive={
              activeScreen === 'NUEVA_VENTA' ||
              activeScreen === 'VENTAS_USUARIOS' ||
              activeScreen === 'CLIENTES'
            }
            items={getVentasDropdownItems(user.role, isCajaOpen)}
            onToggle={() =>
              onSetOpenMenu(openMenu === 'VENTAS' ? null : 'VENTAS')
            }
            onSelect={handleSelectDropdownItem}
          />

          <TopbarDropdown
            label={<span>{canOperateCash ? 'Tesorería' : 'Auditoría'}</span>}
            isOpen={openMenu === 'TESORERIA'}
            isActive={activeScreen === 'APERTURA_CAJA'}
            items={getTesoreriaDropdownItems(user.role, isCajaOpen)}
            onToggle={() =>
              onSetOpenMenu(openMenu === 'TESORERIA' ? null : 'TESORERIA')
            }
            onSelect={handleSelectDropdownItem}
          />

          {isAdmin &&
            ADMIN_SHORTCUT_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateAndClose(item.screen, item.tab)}
                aria-current={
                  activeScreen === item.screen ? 'page' : undefined
                }
                className={`justi-nav-pill text-xs px-2.5 ${
                  activeScreen === item.screen ? 'justi-nav-pill-active' : ''
                }`}
              >
                {renderAdminIcon(item.iconKey)}
                <span>{item.label}</span>
              </button>
            ))}
        </>
      )}
    </nav>
  );
};
