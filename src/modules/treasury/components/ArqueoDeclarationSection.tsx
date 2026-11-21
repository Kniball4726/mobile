import React from 'react';
import { ClosureSummary } from '../../../types/domain.types';
import { formatPesos } from '../../../utils/formatters';

interface ArqueoDeclarationSectionProps {
  isReadOnlyView: boolean;
  summary: ClosureSummary;
  savedObservations?: string;
  declaredCashInput: string;
  setDeclaredCashInput: (val: string) => void;
  closeObservationsInput: string;
  setCloseObservationsInput: (val: string) => void;
}

export const ArqueoDeclarationSection: React.FC<
  ArqueoDeclarationSectionProps
> = ({
  isReadOnlyView,
  summary,
  savedObservations,
  declaredCashInput,
  setDeclaredCashInput,
  closeObservationsInput,
  setCloseObservationsInput,
}) => {
  const declared = Number(declaredCashInput) || 0;
  const liveDiff = declared - summary.expectedCash;

  return (
    <div className="border border-slate-300 dark:border-slate-700 rounded bg-[#F8FAFC] dark:bg-slate-800/80 p-3 space-y-3">
      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wide">
        {isReadOnlyView
          ? 'Resultado del Cierre'
          : 'Declaración Física del Vendedor'}
      </h4>

      {isReadOnlyView ? (
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-700">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Efectivo Físico Declarado:
            </span>
            <span className="font-mono font-bold text-sm text-slate-900 dark:text-slate-100">
              ${formatPesos(summary.declaredCash)}
            </span>
          </div>
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-700">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Diferencia de Arqueo:
            </span>
            <span
              className={`font-mono font-bold text-sm ${
                summary.difference === 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : summary.difference > 0
                    ? 'text-sky-700 dark:text-sky-400'
                    : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {summary.difference === 0
                ? '$0.00 (Caja Cuadrada)'
                : summary.difference > 0
                  ? `+$${formatPesos(summary.difference)} (Sobrante)`
                  : `-$${formatPesos(Math.abs(summary.difference))} (Faltante)`}
            </span>
          </div>
          {savedObservations && (
            <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-700">
              <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-bold mb-0.5">
                Observaciones Registradas:
              </span>
              <p className="text-slate-800 dark:text-slate-200 italic">
                {savedObservations}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Efectivo Físico Contado en Cajón ($):
            </label>
            <input
              type="number"
              step="0.01"
              value={declaredCashInput}
              onChange={(e) => setDeclaredCashInput(e.target.value)}
              placeholder="0.00"
              className="w-full text-base font-mono font-bold px-3 py-1.5 border border-slate-400 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1B5E91] dark:focus:ring-sky-500"
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Ingresa el monto de billetes y monedas que hay en el cajón de la caja.
            </p>
          </div>

          {/* Cálculo en vivo de la diferencia */}
          <div
            className={`p-2.5 rounded border text-xs font-bold flex items-center justify-between ${
              Math.abs(liveDiff) < 0.01
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                : liveDiff > 0
                  ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-300 dark:border-sky-700'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700'
            }`}
          >
            <span>Diferencia vs Efectivo Esperado:</span>
            <span className="font-mono text-sm">
              {Math.abs(liveDiff) < 0.01
                ? '✓ $0.00 (Caja Cuadrada Exacta)'
                : liveDiff > 0
                  ? `▲ Sobrante: +$${liveDiff.toFixed(2)}`
                  : `▼ Faltante: -$${Math.abs(liveDiff).toFixed(2)}`}
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Observaciones de Cierre (Opcional):
            </label>
            <textarea
              rows={2}
              value={closeObservationsInput}
              onChange={(e) => setCloseObservationsInput(e.target.value)}
              placeholder="Notas del turno, entrega de valores, motivo de diferencias..."
              className="w-full text-xs p-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1B5E91] dark:focus:ring-sky-500"
            />
          </div>
        </div>
      )}
    </div>
  );
};
