import React from 'react';
import {
  ArrowRight,
  FileSpreadsheet,
  Package,
  Receipt,
  ShieldCheck,
  Tag,
  Users,
  Wallet,
} from 'lucide-react';
import { ActiveScreen, TesoreriaTab } from '../../../types/domain.types';

interface BiQuickActionsProps {
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab) => void;
}

const QUICK_ACTIONS: {
  screen: ActiveScreen;
  title: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    screen: 'PRODUCTOS',
    title: 'Catálogo & Precios',
    subtitle: 'Modificar precios',
    Icon: Tag,
  },
  {
    screen: 'INVENTARIO',
    title: 'Inventario & Kardex',
    subtitle: 'Stock y reposiciones',
    Icon: Package,
  },
  {
    screen: 'USUARIOS',
    title: 'Operadores',
    subtitle: 'Asignar sucursal',
    Icon: Users,
  },
  {
    screen: 'VENTAS_USUARIOS',
    title: 'Auditoría de Tickets',
    subtitle: 'Historial de ventas',
    Icon: Receipt,
  },
  {
    screen: 'CLIENTES',
    title: 'Clientes CRM',
    subtitle: 'Descuentos 1 solo uso',
    Icon: FileSpreadsheet,
  },
  {
    screen: 'APERTURA_CAJA',
    title: 'Tesorería',
    subtitle: 'Arqueos y turnos',
    Icon: Wallet,
  },
];

export const BiQuickActions: React.FC<BiQuickActionsProps> = ({ onNavigate }) => {
  return (
    <div className="border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-800 rounded-sm p-3.5 shadow-sm">
      <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2.5 flex items-center gap-1.5">
        <ShieldCheck className="h-4 w-4 text-[#1B5E91]" />
        Acciones de Gestión Directa
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {QUICK_ACTIONS.map(({ screen, title, subtitle, Icon }) => (
          <button
            key={screen}
            type="button"
            onClick={() => onNavigate(screen)}
            className="flex items-center justify-between rounded border border-[#9CC2E5] dark:border-slate-700 bg-[#EBF4FC] dark:bg-slate-900 p-2.5 text-left hover:bg-[#D9ECFB] dark:hover:bg-slate-700 transition"
          >
            <div>
              <div className="text-xs font-bold text-[#1B5E91] dark:text-sky-300 flex items-center gap-1">
                <Icon className="h-3.5 w-3.5" />
                {title}
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">{subtitle}</p>
            </div>
            <ArrowRight className="h-3.5 w-3.5 text-[#1B5E91]" />
          </button>
        ))}
      </div>
    </div>
  );
};
