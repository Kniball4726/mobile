import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { MaskedMercadoPagoSettings } from '../../../types/domain.types';

interface MercadoPagoCredentialsFieldsProps {
  mpSettings: MaskedMercadoPagoSettings | null;
  mpAccessToken: string;
  setMpAccessToken: (val: string) => void;
  mpPublicKey: string;
  setMpPublicKey: (val: string) => void;
  mpWebhookSecret: string;
  setMpWebhookSecret: (val: string) => void;
  mpPosId: string;
  setMpPosId: (val: string) => void;
  showMpToken: boolean;
  setShowMpToken: (val: boolean) => void;
}

export const MercadoPagoCredentialsFields: React.FC<
  MercadoPagoCredentialsFieldsProps
> = ({
  mpSettings,
  mpAccessToken,
  setMpAccessToken,
  mpPublicKey,
  setMpPublicKey,
  mpWebhookSecret,
  setMpWebhookSecret,
  mpPosId,
  setMpPosId,
  showMpToken,
  setShowMpToken,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div>
        <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
          Access Token (Producción o Test):
        </label>
        <div className="relative flex items-center">
          <input
            type={showMpToken ? 'text' : 'password'}
            value={mpAccessToken}
            onChange={(e) => setMpAccessToken(e.target.value)}
            placeholder="APP_USR-xxxx o TEST-xxxx"
            className="justi-input w-full font-mono text-xs pr-8"
          />
          <button
            type="button"
            onClick={() => setShowMpToken(!showMpToken)}
            className="absolute right-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            title={showMpToken ? 'Ocultar token' : 'Mostrar token'}
          >
            {showMpToken ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="text-[10px] text-slate-500 mt-0.5">
          {mpSettings?.hasAccessToken
            ? '✓ Token configurado en el servidor (enmascarado con Zero-Knowledge).'
            : 'Sin token cargado.'}
        </p>
      </div>

      <div>
        <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
          Public Key (Clave Pública):
        </label>
        <input
          type="text"
          value={mpPublicKey}
          onChange={(e) => setMpPublicKey(e.target.value)}
          placeholder="APP_USR-xxxx o TEST-xxxx"
          className="justi-input w-full font-mono text-xs"
        />
      </div>

      <div>
        <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
          Webhook Secret (Firma HMAC x-signature):
        </label>
        <input
          type="password"
          value={mpWebhookSecret}
          onChange={(e) => setMpWebhookSecret(e.target.value)}
          placeholder="Opcional para validación de firma"
          className="justi-input w-full font-mono text-xs"
        />
      </div>

      <div>
        <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
          POS ID / Identificador de Caja:
        </label>
        <input
          type="text"
          value={mpPosId}
          onChange={(e) => setMpPosId(e.target.value)}
          placeholder="Ej. SUC_LOCALES_POS1 (Opcional)"
          className="justi-input w-full text-xs"
        />
      </div>
    </div>
  );
};
