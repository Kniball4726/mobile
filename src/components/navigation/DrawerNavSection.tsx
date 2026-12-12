import React from 'react';
import {
  ArrowRightLeft,
  Building2,
  FileText,
  Home,
  Layers,
  LineChart,
  Lock,
  Package,
  PlusCircle,
  Receipt,
  ShieldAlert,
  ShoppingCart,
  Tag,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { ActiveScreen } from '../../types/domain.types';
import { NavMenuItem } from './navigation.config';

interface DrawerNavSectionProps {
  title: string;
  items: NavMenuItem[];
  activeScreen: ActiveScreen;
  onSelect: (item: NavMenuItem) => void;
}

function renderDrawerIcon(item: NavMenuItem) {
  const cls = `h-4 w-4 ${item.iconClassName || 'text-[#1B5E91] dark:text-blue-400'}`;
  switch (item.iconKey) {
    case 'home':
      return <Home className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'user-check':
      return <UserCheck className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'shield-alert':
      return <ShieldAlert className={cls} />;
    case 'file-text':
      return <FileText className={cls} />;
    case 'cart':
      return <ShoppingCart className={cls} />;
    case 'receipt':
      return <Receipt className={cls} />;
    case 'wallet':
      return <Wallet className={cls} />;
    case 'plus-circle':
      return <PlusCircle className={cls} />;
    case 'arrow-lr':
      return <ArrowRightLeft className={cls} />;
    case 'line-chart':
      return <LineChart className="h-4 w-4 text-[#1B5E91] dark:text-blue-400" />;
    case 'tag':
      return <Tag className={cls} />;
    case 'package':
      return <Package className={cls} />;
    case 'lock':
      return <Lock className={cls} />;
    default:
      return null;
  }
}

export const DrawerNavSection: React.FC<DrawerNavSectionProps> = ({
  title,
  items,
  activeScreen,
  onSelect,
}) => (
  <div>
    <span className="px-2 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
      {title}
    </span>
    <div className="mt-1 space-y-0.5">
      {items.map((item) => {
        const isActive =
          activeScreen === item.screen &&
          (!item.tab || item.tab === 'EMPRESAS' || item.tab === 'CAJAS');
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            aria-current={isActive ? 'page' : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-semibold transition ${
              isActive
                ? 'bg-[#DCEAF7] dark:bg-slate-800 text-[#1B5E91] dark:text-blue-400 font-bold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {renderDrawerIcon(item)}
            <span>{item.drawerLabel || item.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);
