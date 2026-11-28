import React from 'react';
import {
  formatIvaConditionLabel,
  getComprobanteLetter,
} from '../../../constants/fiscal.constants';
import { CustomerItem } from '../../../types/domain.types';

interface PosFiscalSummaryBoxProps {
  comprobante: string;
  selectedCustomer: CustomerItem | null;
}

export const PosFiscalSummaryBox: React.FC<PosFiscalSummaryBoxProps> = ({
  comprobante,
  selectedCustomer,
}) => {
  const hasDoc = Boolean(selectedCustomer?.dni || selectedCustomer?.taxId);

  return (
    <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center text-center px-1">
      <span className="text-3xl font-black text-slate-800 dark:text-slate-100 select-none leading-none mb-1">
        {getComprobanteLetter(comprobante)}
      </span>
      <div className="text-[10px] leading-tight space-y-0.5 text-slate-600 dark:text-slate-300 font-medium">
        <div>
          Saldo Cta Cte: <span className="font-bold font-mono">0.00</span>
        </div>
        <div>
          Saldo Cuotas: <span className="font-bold font-mono">0.00</span>
        </div>
        <div>
          Límite Max. Crédito: <span className="font-bold">Ilimitado</span>
        </div>
        <div>
          Coeficiente: <span className="font-bold font-mono">1.00</span>
        </div>
        <div>
          Condición de IVA:{' '}
          <span className="font-bold uppercase">
            {formatIvaConditionLabel(selectedCustomer?.ivaCondition)}
          </span>
        </div>
        <div>
          {selectedCustomer?.taxId ? 'CUIT:' : 'DNI:'}{' '}
          <span
            className={`font-bold ${
              hasDoc
                ? 'font-mono text-slate-800 dark:text-slate-100'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {selectedCustomer?.taxId || selectedCustomer?.dni || 'No Registrado'}
          </span>
        </div>
      </div>
    </div>
  );
};
