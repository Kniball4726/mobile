import React from 'react';
import {
  Home,
  ShieldAlert,
  ShoppingCart,
  Tag,
  Users,
  Wallet,
} from 'lucide-react';
import {
  ActiveScreen,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { getNavPermissions } from './navigation.config';

interface MobileBottomNavProps {
  user: UserProfile;
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab) => void;
}

interface BottomNavTab {
  id: string;
  label: string;
  active: boolean;
  icon: React.ReactNode;
  onClick: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  user,
  activeScreen,
  onNavigate,
}) => {
  const { isMaster, isCrmOnly, canSell, canOperateCash, isAdmin } =
    getNavPermissions(user.role);

  const tabs: BottomNavTab[] = isMaster
    ? [
        {
          id: 'home',
          label: 'Inicio',
          active: activeScreen === 'BIENVENIDO',
          icon: <Home className="h-4 w-4 mb-0.5" />,
          onClick: () => onNavigate('BIENVENIDO'),
        },
        {
          id: 'users',
          label: 'Usuarios',
          active: activeScreen === 'USUARIOS',
          icon: <Users className="h-4 w-4 mb-0.5" />,
          onClick: () => onNavigate('USUARIOS'),
        },
        {
          id: 'master',
          label: 'Control Master',
          active: activeScreen === 'MASTER_CONTROL',
          icon: <ShieldAlert className="h-4 w-4 mb-0.5" />,
          onClick: () => onNavigate('MASTER_CONTROL'),
        },
      ]
    : [
        {
          id: 'home',
          label: 'Inicio',
          active: activeScreen === 'BIENVENIDO',
          icon: <Home className="h-4 w-4 mb-0.5" />,
          onClick: () => onNavigate('BIENVENIDO'),
        },
        ...(!isCrmOnly
          ? [
              {
                id: 'sales',
                label: canSell ? 'Nueva Venta' : 'Ventas',
                active:
                  activeScreen === 'NUEVA_VENTA' ||
                  activeScreen === 'VENTAS_USUARIOS',
                icon: <ShoppingCart className="h-4 w-4 mb-0.5" />,
                onClick: () =>
                  onNavigate(canSell ? 'NUEVA_VENTA' : 'VENTAS_USUARIOS'),
              },
            ]
          : []),
        {
          id: 'crm',
          label: 'Clientes',
          active: activeScreen === 'CLIENTES',
          icon: <Users className="h-4 w-4 mb-0.5" />,
          onClick: () => onNavigate('CLIENTES'),
        },
        ...(!isCrmOnly
          ? [
              {
                id: 'treasury',
                label: canOperateCash ? 'Tesorería' : 'Auditoría',
                active: activeScreen === 'APERTURA_CAJA',
                icon: <Wallet className="h-4 w-4 mb-0.5" />,
                onClick: () => onNavigate('APERTURA_CAJA', 'CAJAS'),
              },
            ]
          : []),
        ...(isAdmin
          ? [
              {
                id: 'products',
                label: 'Precios',
                active: activeScreen === 'PRODUCTOS',
                icon: <Tag className="h-4 w-4 mb-0.5" />,
                onClick: () => onNavigate('PRODUCTOS'),
              },
            ]
          : []),
      ];

  return (
    <nav
      aria-label="Navegación principal"
      className="justi-mobile-nav sm:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#3A72A3] px-1 py-1 shadow-[0_-2px_8px_rgba(0,0,0,0.15)]"
    >
      <div className="grid grid-flow-col auto-cols-fr gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={tab.onClick}
            aria-current={tab.active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center rounded py-1 text-[11px] font-semibold leading-tight ${
              tab.active
                ? 'bg-white dark:bg-slate-800 text-[#E66000] dark:text-amber-400'
                : 'text-white/95'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
