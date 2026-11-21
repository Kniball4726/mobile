import React from 'react';
import {
  ActiveScreen,
  CashRegisterRecord,
  TesoreriaTab,
  UserProfile,
} from '../../types/domain.types';
import { Users, ShieldAlert } from 'lucide-react';
import { HomeTile } from './components/HomeTile';
import { CajaControlCard } from './components/CajaControlCard';

interface HomeViewProps {
  user: UserProfile;
  onNavigate: (
    screen: ActiveScreen,
    tesoreriaTab?: TesoreriaTab,
    consumidorFinal?: boolean,
  ) => void;
  isCajaOpen?: boolean;
  activeRegister?: CashRegisterRecord | null;
  onOpenCaja?: () => void;
  onCloseCaja?: () => void;
}

/**
 * Inicio para MASTER, CASHIER y CRM.
 * (El rol ADMIN usa `AdminDashboardView`, ver App.tsx.)
 */
export const HomeView: React.FC<HomeViewProps> = ({
  user,
  onNavigate,
  isCajaOpen = false,
  activeRegister = null,
  onOpenCaja,
  onCloseCaja,
}) => {
  const isMaster = user.role === 'MASTER';
  const isCrmOnly = user.role === 'CRM';
  const canSell = user.role === 'CASHIER';

  const locked = canSell && !isCajaOpen;

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-0 transition-colors">
      <div className="justi-title-strip">
        {isMaster ? 'Panel Master de Control' : 'Bienvenido'}
      </div>

      <div className="flex-1 p-3.5 sm:p-6">
        {isMaster ? (
          <div className="max-w-2xl mx-auto py-6">
            <div className="text-center mb-6">
              <h2 className="text-base sm:text-lg font-bold text-[#1B5E91] dark:text-sky-300">
                Bienvenido, {user.fullName}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Acceso exclusivo de administración de sistema y gobernanza de cuentas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onNavigate('USUARIOS')}
                className="h-36 rounded-lg border-2 border-[#9CC2E5] dark:border-slate-700 bg-gradient-to-b from-[#DCECFB] to-[#C7E0F8] dark:from-slate-800 dark:to-slate-900 p-4 flex flex-col items-center justify-center text-center shadow-md hover:from-[#CBE3FA] hover:to-[#B4D6F5] dark:hover:from-slate-700 dark:hover:to-slate-800 active:scale-[0.98] transition group"
              >
                <div className="p-2.5 rounded-full bg-[#1B5E91] text-white mb-2 shadow group-hover:scale-105 transition">
                  <Users className="h-6 w-6" />
                </div>
                <span className="text-sm sm:text-base font-bold text-[#1B5E91] dark:text-sky-300 leading-snug">
                  Gestión de Usuarios
                </span>
                <span className="text-[11px] text-[#2D6DA3] dark:text-sky-400/80 mt-1">
                  Crear Administradores, Cajeros, CRM y asignar Sucursales
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('MASTER_CONTROL')}
                className="h-36 rounded-lg border-2 border-red-300 dark:border-red-900 bg-gradient-to-b from-red-50 to-orange-100 dark:from-slate-800 dark:to-slate-900 p-4 flex flex-col items-center justify-center text-center shadow-md hover:from-red-100 hover:to-orange-200 dark:hover:from-slate-700 dark:hover:to-slate-800 active:scale-[0.98] transition group"
              >
                <div className="p-2.5 rounded-full bg-red-600 text-white mb-2 shadow group-hover:scale-105 transition">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <span className="text-sm sm:text-base font-bold text-red-900 dark:text-red-300 leading-snug">
                  Control Master
                </span>
                <span className="text-[11px] text-red-700 dark:text-red-400 mt-1">
                  Kill-Switch de Emergencia, Revocar Sesiones, API Keys &amp; Webhooks
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {canSell && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 rounded-lg bg-white dark:bg-slate-800/80 border border-[#9CC2E5] dark:border-slate-700 shadow-xs">
                <div>
                  <h2 className="text-xs sm:text-sm font-extrabold text-[#1B5E91] dark:text-sky-300 flex items-center gap-1.5">
                    <span>Hola, {user.fullName}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#DCEAF7] dark:bg-slate-700 text-[#1B5E91] dark:text-sky-200">
                      Sucursal {user.branch || 'LOCALES'}
                    </span>
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {isCajaOpen
                      ? `Turno de venta activo. Saldo en cajón: $${activeRegister ? activeRegister.currentBalance.toLocaleString('es-AR', { minimumFractionDigits: 2 }) : '0.00'}`
                      : 'Tu turno aún no ha sido iniciado. Por favor, abre caja con la tarjeta principal para habilitar las funciones de venta.'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 self-start sm:self-auto">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      isCajaOpen
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                        : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCajaOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                      }`}
                    />
                    {isCajaOpen ? 'Caja en Operación' : 'Caja Cerrada (Operaciones Bloqueadas)'}
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-4">
              {canSell && (
                <>
                  <CajaControlCard
                    isCajaOpen={isCajaOpen}
                    activeRegister={activeRegister}
                    onOpen={onOpenCaja ?? (() => onNavigate('APERTURA_CAJA', 'ABRIR_CAJA'))}
                    onClose={onCloseCaja ?? (() => onNavigate('APERTURA_CAJA', 'CAJAS'))}
                  />

                  <HomeTile
                    label="Nueva Venta"
                    sublabel="(Consumidor Final)"
                    locked={locked}
                    title="Nueva Venta rápida a Consumidor Final"
                    lockedTitle="Debes abrir caja para comenzar a registrar ventas"
                    onClick={() => onNavigate('NUEVA_VENTA', undefined, true)}
                  />

                  <HomeTile
                    label="Nueva Venta"
                    locked={locked}
                    title="Nueva Venta con selección de cliente y factura"
                    lockedTitle="Debes abrir caja para comenzar a registrar ventas"
                    onClick={() => onNavigate('NUEVA_VENTA', undefined, false)}
                  />
                </>
              )}

              {!isCrmOnly && (
                <HomeTile
                  label={canSell ? 'Mis Ventas' : 'Ventas por Usuario'}
                  sublabel="(Historial POS)"
                  locked={locked}
                  title="Consultar historial de ventas POS"
                  lockedTitle="Debes abrir caja para acceder a las ventas del turno"
                  onClick={() => onNavigate('VENTAS_USUARIOS')}
                />
              )}

              <HomeTile
                label="Clientes"
                sublabel="(CRM Descuentos)"
                locked={locked}
                title="Gestión de clientes y descuentos CRM"
                lockedTitle="Debes abrir caja para consultar y facturar a clientes"
                onClick={() => onNavigate('CLIENTES')}
              />

              {!isCrmOnly && (
                <HomeTile
                  label="Tesorería"
                  sublabel="(Cajas / Gastos)"
                  locked={locked}
                  title="Control de cajas y registro de gastos"
                  lockedTitle='Usa la tarjeta principal "Abrir Caja" para iniciar tu turno'
                  onClick={() => onNavigate('APERTURA_CAJA', 'CAJAS')}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <footer className="py-2 mb-16 sm:mb-0 sm:px-40 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
        Copyright ©2026 JustiMobile™ - Todos y cada uno de los derechos reservados
      </footer>
    </div>
  );
};
