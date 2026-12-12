import React from 'react';
import { POS_COMPROBANTE_OPTIONS } from '../../../constants/fiscal.constants';

interface PosReceiptMetaFieldsProps {
  comprobante: string;
  setComprobante: (val: string) => void;
  sucursal: 'LOCALES' | 'CARRERAS';
  setSucursal: (val: 'LOCALES' | 'CARRERAS') => void;
  assignedBranch: 'LOCALES' | 'CARRERAS';
  isBranchLocked: boolean;
  remitoNumber: string;
  setRemitoNumber: (val: string) => void;
}

export const PosReceiptMetaFields: React.FC<PosReceiptMetaFieldsProps> = ({
  comprobante,
  setComprobante,
  sucursal,
  setSucursal,
  assignedBranch,
  isBranchLocked,
  remitoNumber,
  setRemitoNumber,
}) => {
  return (
    <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2 text-xs">
      <div className="col-span-2 sm:col-span-1 flex flex-col lg:flex-row lg:items-center lg:justify-end gap-1 lg:gap-2">
        <label
          htmlFor="pos-receipt-type"
          className="lg:w-24 font-semibold text-slate-700 dark:text-slate-200"
        >
          Comprobante:
        </label>
        <select
          id="pos-receipt-type"
          name="receipt-type"
          autoComplete="off"
          value={comprobante}
          onChange={(e) => setComprobante(e.target.value)}
          className="justi-select w-full lg:w-48 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 dark:border-slate-700"
        >
          {POS_COMPROBANTE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-1 lg:gap-2">
        <label
          htmlFor="pos-branch"
          className="lg:w-24 font-semibold text-slate-700 dark:text-slate-200"
        >
          Sucursal:
        </label>
        <select
          id="pos-branch"
          name="branch"
          autoComplete="off"
          value={isBranchLocked ? assignedBranch : sucursal}
          disabled={isBranchLocked}
          onChange={(e) => setSucursal(e.target.value as 'LOCALES' | 'CARRERAS')}
          title={
            isBranchLocked
              ? 'Sucursal asignada por el Administrador (bloqueada)'
              : 'Seleccionar sucursal'
          }
          className="justi-select w-full lg:w-48 font-semibold bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 dark:border-slate-700 disabled:bg-slate-200 dark:disabled:bg-slate-800/60 disabled:text-slate-700 dark:disabled:text-slate-400 disabled:cursor-not-allowed"
        >
          <option value="LOCALES">LOCALES</option>
          <option value="CARRERAS">CARRERAS</option>
        </select>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-1 lg:gap-2">
        <label
          htmlFor="pos-remito-number"
          className="lg:w-24 font-semibold text-slate-700 dark:text-slate-200"
        >
          Nº Remito:
        </label>
        <input
          id="pos-remito-number"
          name="delivery-note-number"
          type="text"
          value={remitoNumber}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setRemitoNumber(e.target.value)}
          placeholder="Opcional…"
          className="justi-input w-full lg:w-48 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 dark:border-slate-700"
        />
      </div>
    </div>
  );
};
