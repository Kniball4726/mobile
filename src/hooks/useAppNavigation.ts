import { useCallback, useEffect, useState } from 'react';
import {
  ActiveScreen,
  CustomerItem,
  MasterTab,
  TesoreriaTab,
  UserRole,
} from '../types/domain.types';

const VALID_SCREENS: readonly ActiveScreen[] = [
  'BIENVENIDO',
  'NUEVA_VENTA',
  'VENTAS_USUARIOS',
  'CLIENTES',
  'APERTURA_CAJA',
  'PRODUCTOS',
  'INVENTARIO',
  'USUARIOS',
  'MASTER_CONTROL',
  'MASTER_COMPANY_SETTINGS',
];

export function readScreenFromHash(): ActiveScreen {
  if (typeof window === 'undefined') return 'BIENVENIDO';
  const raw = window.location.hash.replace(/^#\/?/, '').toUpperCase();
  return (VALID_SCREENS as readonly string[]).includes(raw)
    ? (raw as ActiveScreen)
    : 'BIENVENIDO';
}

const MASTER_TABS: readonly MasterTab[] = [
  'EMPRESAS',
  'INTEGRACIONES',
  'SEGURIDAD',
  'AUDITORIA',
];

function isMasterTab(tab: TesoreriaTab | MasterTab): tab is MasterTab {
  return (MASTER_TABS as readonly string[]).includes(tab);
}

export function useAppNavigation(
  activeScreen: ActiveScreen,
  setActiveScreen: (screen: ActiveScreen) => void,
  userRole?: UserRole,
) {
  const [tesoreriaTab, setTesoreriaTab] = useState<TesoreriaTab>('CAJAS');
  const [masterTab, setMasterTab] = useState<MasterTab>('EMPRESAS');
  const [autoCloseRegisterId, setAutoCloseRegisterId] = useState<string | null>(
    null,
  );
  const [consumidorFinalMode, setConsumidorFinalMode] = useState(false);
  const [selectedCustomerForSale, setSelectedCustomerForSale] =
    useState<CustomerItem | null>(null);

  const pushScreen = useCallback(
    (screen: ActiveScreen) => {
      setActiveScreen(screen);
      if (typeof window !== 'undefined') {
        const targetHash = `#/${screen.toLowerCase()}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState({ screen }, '', targetHash);
        }
      }
    },
    [setActiveScreen],
  );

  // Sincronizar botón "Atrás" del navegador / Android PWA con las pantallas internas
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      setActiveScreen(readScreenFromHash());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [setActiveScreen]);

  const handleNavigate = useCallback(
    (
      screen: ActiveScreen,
      tab?: TesoreriaTab | MasterTab,
      consumidorFinal?: boolean,
    ) => {
      if (
        userRole === 'CRM' &&
        (screen === 'NUEVA_VENTA' || screen === 'APERTURA_CAJA')
      ) {
        pushScreen('CLIENTES');
        return;
      }
      if (userRole === 'ADMIN' && screen === 'NUEVA_VENTA') {
        pushScreen('BIENVENIDO');
        return;
      }

      pushScreen(screen);

      if (tab) {
        if (isMasterTab(tab)) {
          setMasterTab(tab);
        } else {
          setTesoreriaTab(tab);
        }
      }

      if (typeof consumidorFinal === 'boolean') {
        setConsumidorFinalMode(consumidorFinal);
        if (consumidorFinal) {
          setSelectedCustomerForSale(null);
        }
      }
    },
    [pushScreen, userRole],
  );

  const selectCustomerForSale = useCallback(
    (customer: CustomerItem) => {
      if (userRole !== 'CASHIER') return;
      setSelectedCustomerForSale(customer);
      setConsumidorFinalMode(false);
      pushScreen('NUEVA_VENTA');
    },
    [pushScreen, userRole],
  );

  return {
    activeScreen,
    tesoreriaTab,
    setTesoreriaTab,
    masterTab,
    setMasterTab,
    autoCloseRegisterId,
    setAutoCloseRegisterId,
    consumidorFinalMode,
    selectedCustomerForSale,
    handleNavigate,
    selectCustomerForSale,
  };
}
