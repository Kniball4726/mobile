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
      <h1 className="justi-title-strip">
        {isMaster ? 'Panel Master de Control' : 'Bienvenido'}
      </h1>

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
                className="flex min-h-36 flex-col items-start justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <div className="rounded-lg bg-blue-50 p-2.5 text-[#1B5E91] dark:bg-slate-700 dark:text-sky-300">
                  <Users className="h-6 w-6" />
                </div>
                <span className="text-sm font-bold leading-snug text-slate-900 dark:text-slate-100 sm:text-base">
                  Gestión de Usuarios
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  Crear Administradores, Cajeros, CRM y asignar Sucursales
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('MASTER_CONTROL')}
                className="flex min-h-36 flex-col items-start justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <div className="rounded-lg bg-amber-50 p-2.5 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <span className="text-sm font-bold leading-snug text-slate-900 dark:text-slate-100 sm:text-base">
                  Control Master
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  Kill-Switch de Emergencia, Revocar Sesiones, API Keys &amp; Webhooks
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {canSell && (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/80 sm:flex-row sm:items-center sm:justify-between"
              >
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

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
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
