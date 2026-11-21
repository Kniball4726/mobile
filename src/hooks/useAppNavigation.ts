import { useCallback, useState } from 'react';
import {
  ActiveScreen,
  CustomerItem,
  MasterTab,
  TesoreriaTab,
  UserRole,
} from '../types/domain.types';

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
        setActiveScreen('CLIENTES');
        return;
      }
      if (userRole === 'ADMIN' && screen === 'NUEVA_VENTA') {
        setActiveScreen('BIENVENIDO');
        return;
      }

      setActiveScreen(screen);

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
    [setActiveScreen, userRole],
  );

  const selectCustomerForSale = useCallback(
    (customer: CustomerItem) => {
      if (userRole !== 'CASHIER') return;
      setSelectedCustomerForSale(customer);
      setConsumidorFinalMode(false);
      setActiveScreen('NUEVA_VENTA');
    },
    [setActiveScreen, userRole],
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
