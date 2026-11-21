import React from 'react';
import { Clock, Wallet } from 'lucide-react';
import {
  ActiveScreen,
  CashOperationRecord,
  CashRegisterRecord,
  TesoreriaTab,
} from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';

interface BiSupervisionTabProps {
  openRegisters: CashRegisterRecord[];
  todayExpenses: CashOperationRecord[];
  onCloseRegister: (registerId: string, cashierName: string) => void;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab) => void;
}

export const BiSupervisionTab: React.FC<BiSupervisionTabProps> = ({
  openRegisters,
  todayExpenses,
  onCloseRegister,
  onNavigate,
}) => {
  return (
    <div className="space-y-4">
      {/* Cajas Activas en Turno */}
      <div className="border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-800/90 rounded-sm overflow-hidden shadow-sm">
        <div className="bg-[#4E8EC2] px-3.5 py-2 text-white flex items-center justify-between text-xs">
          <span className="font-bold flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            Cajeros Activos en Turno ({openRegisters.length})
          </span>
          <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded">
            Supervisión en Tiempo Real
          </span>
        </div>

        <div className="p-3">
          {openRegisters.length === 0 ? (
            <div className="rounded border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-xs text-slate-500">
              No hay cajas abiertas en este momento en ninguna sucursal.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {openRegisters.map((reg) => (
                <div
                  key={reg.id}
                  className="rounded border border-[#80AED8] dark:border-slate-700 bg-[#F5FAFF] dark:bg-slate-900/80 p-3 text-xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        {reg.boxType}
                      </span>
                      <h4 className="font-extrabold text-[#1B5E91] dark:text-sky-300 text-sm">
                        {reg.userFullName}
                      </h4>
                    </div>
                    <span className="rounded bg-[#DCEAF7] dark:bg-slate-800 border border-[#9CC2E5] dark:border-slate-700 px-2 py-0.5 text-[10px] font-bold text-[#1B5E91] dark:text-sky-300">
                      {reg.branch}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-2">
                    <div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">
                        Apertura: {reg.openedAt}
                      </div>
                      <div className="text-sm font-extrabold text-emerald-800 dark:text-emerald-400">
                        Saldo: ${formatPesos(reg.currentBalance)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-400 dark:border-emerald-700 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                        ABIERTA
                      </span>
                      <button
                        type="button"
                        onClick={() => onCloseRegister(reg.id, reg.userFullName)}
                        className="justi-btn-primary text-[10px] py-1 px-2 font-bold"
                        title="Cerrar turno de caja forzadamente"
                      >
                        Cerrar Caja
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Gastos y Egresos Reportados */}
      <div className="border border-[#80AED8] dark:border-slate-700 bg-white dark:bg-slate-800/90 rounded-sm overflow-hidden shadow-sm">
        <div className="bg-[#4E8EC2] px-3.5 py-2 text-white flex items-center justify-between text-xs">
          <span className="font-bold flex items-center gap-1.5">
            <Wallet className="h-4 w-4" />
            Gastos y Egresos de Caja ({todayExpenses.length})
          </span>
          <button
            type="button"
            onClick={() => onNavigate('APERTURA_CAJA', 'CAJAS')}
            className="text-[11px] bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded transition text-white"
          >
            Auditar Historial Completo →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs text-left">
            <thead>
              <tr className="bg-[#DCEAF7] dark:bg-slate-800 text-[#1B5E91] dark:text-sky-300 border-b border-[#80AED8] dark:border-slate-700">
                <th className="py-2 px-3">Fecha / Hora</th>
                <th className="py-2 px-3">Cajero</th>
                <th className="py-2 px-3">Sucursal</th>
                <th className="py-2 px-3">Categoría</th>
                <th className="py-2 px-3">Detalle / Justificativo</th>
                <th className="py-2 px-3 text-right">Importe $</th>
              </tr>
            </thead>
            <tbody>
              {todayExpenses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 px-3 text-center text-slate-500">
                    No se han registrado egresos ni gastos de mostrador.
                  </td>
                </tr>
              ) : (
                todayExpenses.slice(0, 15).map((op, idx) => (
                  <tr
                    key={op.id}
                    className={`border-b border-slate-200 dark:border-slate-700/60 ${
                      idx % 2 === 0
                        ? 'bg-white dark:bg-slate-800/50'
                        : 'bg-[#F8FAFD] dark:bg-slate-900/40'
                    }`}
                  >
                    <td className="py-2 px-3 whitespace-nowrap text-slate-600 dark:text-slate-400">
                      {op.createdAt}
                    </td>
                    <td className="py-2 px-3 font-bold text-slate-800 dark:text-slate-100">
                      {op.userFullName || 'Cajero'}
                    </td>
                    <td className="py-2 px-3">
                      <span className="rounded bg-[#DCEAF7] border border-[#9CC2E5] px-1.5 py-0.5 text-[10px] font-bold text-[#1B5E91]">
                        {op.branch || 'LOCALES'}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-slate-700 dark:text-slate-300">
                      {op.category || 'Gastos Varios'}
                    </td>
                    <td className="py-2 px-3 max-w-sm truncate text-slate-800 dark:text-slate-200">
                      {op.detail}
                    </td>
                    <td className="py-2 px-3 text-right font-mono font-bold text-red-700 dark:text-red-400">
                      -${formatPesos(op.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
