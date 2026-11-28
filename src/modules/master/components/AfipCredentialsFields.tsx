import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AFIP_CBTE_OPTIONS } from '../../../constants/fiscal.constants';
import { MaskedAfipSettings } from '../../../types/domain.types';

interface AfipCredentialsFieldsProps {
  afipSettings: MaskedAfipSettings | null;
  afipCuit: string;
  setAfipCuit: (val: string) => void;
  afipPuntoVenta: number;
  setAfipPuntoVenta: (val: number) => void;
  afipDefaultCbteTipo: number;
  setAfipDefaultCbteTipo: (val: number) => void;
  afipCert: string;
  setAfipCert: (val: string) => void;
  afipPrivateKey: string;
  setAfipPrivateKey: (val: string) => void;
  showAfipKey: boolean;
  setShowAfipKey: (val: boolean) => void;
}

export const AfipCredentialsFields: React.FC<AfipCredentialsFieldsProps> = ({
  afipSettings,
  afipCuit,
  setAfipCuit,
  afipPuntoVenta,
  setAfipPuntoVenta,
  afipDefaultCbteTipo,
  setAfipDefaultCbteTipo,
  afipCert,
  setAfipCert,
  afipPrivateKey,
  setAfipPrivateKey,
  showAfipKey,
  setShowAfipKey,
}) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
            CUIT de la Empresa / Titular:
          </label>
          <input
            type="text"
            value={afipCuit}
            onChange={(e) => setAfipCuit(e.target.value)}
            placeholder="Ej. 20-12345678-9 o 30712345678"
            maxLength={13}
            className="justi-input w-full font-mono text-xs"
          />
          <p className="text-[10px] text-slate-500 mt-0.5">
            11 dígitos con validación matemática de dígito verificador.
          </p>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
            Punto de Venta AFIP (Pto Vta):
          </label>
          <input
            type="number"
            min={1}
            max={99999}
            value={afipPuntoVenta}
            onChange={(e) => setAfipPuntoVenta(Number(e.target.value))}
            placeholder="Ej. 1"
            className="justi-input w-full text-xs font-bold"
          />
          <p className="text-[10px] text-slate-500 mt-0.5">
            Número de punto de venta habilitado en AFIP para WSFE.
          </p>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
            Comprobante por Defecto:
          </label>
          <select
            value={afipDefaultCbteTipo}
            onChange={(e) => setAfipDefaultCbteTipo(Number(e.target.value))}
            className="justi-input w-full text-xs"
          >
            {AFIP_CBTE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Se ajusta automáticamente según la condición de IVA del cliente.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
            Certificado Digital X.509 (.crt / .pem):
          </label>
          <textarea
            rows={3}
            value={afipCert}
            onChange={(e) => setAfipCert(e.target.value)}
            placeholder="Pegue aquí el contenido de -----BEGIN CERTIFICATE----- ... -----END CERTIFICATE-----"
            className="justi-input w-full font-mono text-[11px] resize-y"
          />
          <p className="text-[10px] text-slate-500 mt-0.5">
            {afipSettings?.hasCert
              ? '✓ Certificado X.509 cargado en servidor.'
              : 'Sin certificado digital cargado.'}
          </p>
          {afipSettings?.certStatus && (
            <p
              className={`text-[10px] mt-1 font-semibold ${
                afipSettings.certStatus.isExpired
                  ? 'text-red-600 dark:text-red-400'
                  : afipSettings.certStatus.daysRemaining <= 30
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {afipSettings.certStatus.isExpired
                ? `⚠ Certificado AFIP vencido el ${new Date(afipSettings.certStatus.expiresAt).toLocaleDateString('es-AR')}. Renueva en AFIP.`
                : afipSettings.certStatus.daysRemaining <= 30
                  ? `⚠ Vence en ${afipSettings.certStatus.daysRemaining} día(s) (${new Date(afipSettings.certStatus.expiresAt).toLocaleDateString('es-AR')}) — renovar pronto.`
                  : `✓ Vigente hasta ${new Date(afipSettings.certStatus.expiresAt).toLocaleDateString('es-AR')} (${afipSettings.certStatus.daysRemaining} días)${afipSettings.certStatus.subjectCn ? ` · ${afipSettings.certStatus.subjectCn}` : ''}`}
            </p>
          )}
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
            Clave Privada (.key / PEM):
          </label>
          <div className="relative">
            <textarea
              rows={3}
              value={afipPrivateKey}
              onChange={(e) => setAfipPrivateKey(e.target.value)}
              placeholder="Pegue aquí el contenido de -----BEGIN PRIVATE KEY----- ... -----END PRIVATE KEY-----"
              className="justi-input w-full font-mono text-[11px] resize-y pr-8"
            />
            <button
              type="button"
              onClick={() => setShowAfipKey(!showAfipKey)}
              className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              title={showAfipKey ? 'Ocultar' : 'Mostrar'}
            >
              {showAfipKey ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          <p className="text-[10px] text-slate-500 mt-0.5">
            {afipSettings?.hasPrivateKey
              ? '✓ Clave privada resguardada con Zero-Knowledge.'
              : 'Sin clave privada cargada.'}
          </p>
        </div>
      </div>
    </>
  );
};
