import {
  ActiveScreen,
  MasterTab,
  TesoreriaTab,
  UserRole,
} from '../../types/domain.types';

export interface NavPermissions {
  isMaster: boolean;
  isCrmOnly: boolean;
  canSell: boolean;
  canOperateCash: boolean;
  isAdmin: boolean;
}

export function getNavPermissions(role: UserRole): NavPermissions {
  return {
    isMaster: role === 'MASTER',
    isCrmOnly: role === 'CRM',
    canSell: role === 'CASHIER',
    canOperateCash: role === 'CASHIER',
    isAdmin: role === 'ADMIN',
  };
}

export interface NavMenuItem {
  id: string;
  label: string;
  drawerLabel?: string;
  screen: ActiveScreen;
  tab?: TesoreriaTab | MasterTab;
  action?: 'CLOSE_REGISTER';
  dividerBefore?: boolean;
  iconKey?:
    | 'home'
    | 'users'
    | 'user-check'
    | 'building'
    | 'layers'
    | 'shield-alert'
    | 'file-text'
    | 'cart'
    | 'receipt'
    | 'wallet'
    | 'plus-circle'
    | 'arrow-lr'
    | 'line-chart'
    | 'tag'
    | 'package'
    | 'lock';
  iconClassName?: string;
}

export const MASTER_DROPDOWN_ITEMS: NavMenuItem[] = [
  {
    id: 'master-empresas',
    label: 'Empresas & Marca',
    screen: 'MASTER_CONTROL',
    tab: 'EMPRESAS',
    iconKey: 'building',
    iconClassName: 'text-blue-600 dark:text-sky-400',
  },
  {
    id: 'master-integraciones',
    label: 'Integraciones (MP / AFIP)',
    screen: 'MASTER_CONTROL',
    tab: 'INTEGRACIONES',
    iconKey: 'layers',
    iconClassName: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'master-seguridad',
    label: 'Seguridad & APIs',
    drawerLabel: 'Seguridad & Kill-Switch',
    screen: 'MASTER_CONTROL',
    tab: 'SEGURIDAD',
    iconKey: 'shield-alert',
    iconClassName: 'text-amber-600 dark:text-amber-400',
  },
  {
    id: 'master-auditoria',
    label: 'Bitácora de Auditoría',
    screen: 'MASTER_CONTROL',
    tab: 'AUDITORIA',
    dividerBefore: true,
    iconKey: 'file-text',
    iconClassName: 'text-indigo-600 dark:text-indigo-400',
  },
];

export function getVentasDropdownItems(
  role: UserRole,
  isCajaOpen = false,
): NavMenuItem[] {
  const { canSell } = getNavPermissions(role);
  const items: NavMenuItem[] = [];
  if (canSell) {
    items.push({
      id: 'ventas-nueva',
      label: 'Nueva Venta (POS)',
      drawerLabel: 'Nueva Venta en POS',
      screen: 'NUEVA_VENTA',
      iconKey: 'cart',
      iconClassName: 'text-emerald-600 dark:text-emerald-400',
    });
    if (isCajaOpen) {
      items.push({
        id: 'ventas-cerrar-caja',
        label: 'Cerrar Caja (Arqueo)',
        drawerLabel: 'Cerrar Caja (Arqueo)',
        screen: 'APERTURA_CAJA',
        tab: 'CAJAS',
        action: 'CLOSE_REGISTER',
        iconKey: 'lock',
        iconClassName: 'text-rose-600 dark:text-rose-400 font-bold',
      });
    }
  }
  items.push({
    id: 'ventas-historial',
    label: role === 'CASHIER' ? 'Mis Ventas Registradas' : 'Ventas por Usuario',
    drawerLabel:
      role === 'CASHIER'
        ? 'Mis Ventas Registradas'
        : 'Auditoría de Ventas por Usuario',
    screen: 'VENTAS_USUARIOS',
    dividerBefore: canSell,
    iconKey: 'receipt',
    iconClassName: 'text-[#1B5E91] dark:text-blue-400',
  });
  items.push({
    id: 'ventas-clientes',
    label: 'Clientes CRM',
    drawerLabel: 'Clientes CRM (Descuentos)',
    screen: 'CLIENTES',
    dividerBefore: true,
    iconKey: 'users',
    iconClassName: 'text-blue-600 dark:text-blue-400',
  });
  return items;
}

export function getTesoreriaDropdownItems(
  role: UserRole,
  isCajaOpen = false,
): NavMenuItem[] {
  const { canOperateCash } = getNavPermissions(role);
  const items: NavMenuItem[] = [
    {
      id: 'tes-cajas',
      label: canOperateCash ? 'Cajas' : 'Auditoría de Cajas',
      drawerLabel: canOperateCash ? 'Consulta de Cajas' : 'Auditoría de Cajas',
      screen: 'APERTURA_CAJA',
      tab: 'CAJAS',
      iconKey: 'wallet',
      iconClassName: 'text-[#1B5E91] dark:text-blue-400',
    },
  ];
  if (canOperateCash) {
    const hideOpenOption = role === 'CASHIER' && isCajaOpen;
    if (!hideOpenOption) {
      items.push({
        id: 'tes-abrir',
        label: 'Abrir Nueva Caja',
        screen: 'APERTURA_CAJA',
        tab: 'ABRIR_CAJA',
        dividerBefore: true,
        iconKey: 'plus-circle',
        iconClassName: 'text-emerald-600 dark:text-emerald-400',
      });
    }

    if (isCajaOpen) {
      items.push({
        id: 'tes-cerrar',
        label: 'Cerrar Caja (Arqueo)',
        drawerLabel: 'Cerrar Caja (Arqueo)',
        screen: 'APERTURA_CAJA',
        tab: 'CAJAS',
        action: 'CLOSE_REGISTER',
        dividerBefore: true,
        iconKey: 'lock',
        iconClassName: 'text-rose-600 dark:text-rose-400 font-bold',
      });
    }

    items.push(
      {
        id: 'tes-operacion',
        label: 'Registrar Operación de Caja',
        drawerLabel: 'Operación de Caja',
        screen: 'APERTURA_CAJA',
        tab: 'OPERACION_CAJA',
        dividerBefore: !hideOpenOption && !isCajaOpen,
        iconKey: 'arrow-lr',
        iconClassName: 'text-indigo-600 dark:text-indigo-400',
      },
      {
        id: 'tes-gasto',
        label: 'Nuevo Gasto',
        drawerLabel: 'Nuevo Gasto de Mostrador',
        screen: 'APERTURA_CAJA',
        tab: 'NUEVO_GASTO',
        dividerBefore: false,
        iconKey: 'file-text',
        iconClassName: 'text-red-600 dark:text-red-400',
      },
    );
  }
  return items;
}

export const ADMIN_SHORTCUT_ITEMS: NavMenuItem[] = [
  {
    id: 'admin-bi',
    label: 'Dashboard BI',
    drawerLabel: 'Inteligencia de Negocios (BI)',
    screen: 'BIENVENIDO',
    iconKey: 'line-chart',
    iconClassName: 'text-amber-300',
  },
  {
    id: 'admin-productos',
    label: 'Productos',
    drawerLabel: 'Catálogo y Precios',
    screen: 'PRODUCTOS',
    iconKey: 'tag',
    iconClassName: 'text-amber-600 dark:text-amber-400',
  },
  {
    id: 'admin-inventario',
    label: 'Inventario',
    drawerLabel: 'Inventario y Kardex',
    screen: 'INVENTARIO',
    iconKey: 'package',
    iconClassName: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'admin-usuarios',
    label: 'Operadores',
    drawerLabel: 'Operadores y Sucursales',
    screen: 'USUARIOS',
    iconKey: 'user-check',
    iconClassName: 'text-[#1B5E91] dark:text-blue-400',
  },
];
