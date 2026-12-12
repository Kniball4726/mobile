import React from 'react';

interface PosPaymentActionBarProps {
  generalObservations: string;
  setGeneralObservations: (val: string) => void;
  submitting: boolean;
  onCheckout: () => void;
  onCancel: () => void;
}

export const PosPaymentActionBar: React.FC<PosPaymentActionBarProps> = ({
  generalObservations,
  setGeneralObservations,
  submitting,
  onCheckout,
  onCancel,
}) => {
  return (
    <>
      <div>
        <label
          htmlFor="pos-sale-observations"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
        >
          Observaciones:
        </label>
        <textarea
          id="pos-sale-observations"
          name="sale-observations"
          autoComplete="off"
          rows={2}
          value={generalObservations}
          onChange={(e) => setGeneralObservations(e.target.value)}
          className="justi-input w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 dark:border-slate-700"
        />
      </div>

      <div className="flex justify-center py-2">
        <div className="justi-bottom-action-box w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center gap-2 sm:px-6">
          <button
            type="button"
            disabled={submitting}
            aria-busy={submitting}
            onClick={onCheckout}
            className="justi-btn-primary py-2.5 sm:py-1.5 px-5 font-bold text-sm sm:text-xs"
          >
            <span aria-live="polite">
              {submitting ? 'Guardando…' : 'Guardar'}
            </span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="justi-btn-primary py-2.5 sm:py-1.5 px-5 text-sm sm:text-xs font-bold"
          >
            Cancelar
          </button>
        </div>
      </div>
    </>
  );
};
