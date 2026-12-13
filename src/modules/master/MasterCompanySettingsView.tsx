import React from 'react';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { JustiFooter } from '../../components/JustiFooter';
import { useBranding } from '../../context/BrandingContext';
import { ActiveScreen } from '../../types/domain.types';
import { getStoredCompanyId } from '../../utils/tenant-events';
import { BrandingCustomizerCard } from './components/BrandingCustomizerCard';

interface MasterCompanySettingsViewProps {
  token: string;
  onNavigate: (screen: ActiveScreen) => void;
}

export const MasterCompanySettingsView: React.FC<
  MasterCompanySettingsViewProps
> = ({ token, onNavigate }) => {
  const activeCompanyId = getStoredCompanyId();
  const { branding, loading, reloadBranding } = useBranding();
  const isActiveBrandingLoaded =
    Boolean(activeCompanyId) && branding.companyId === activeCompanyId;

  return (
    <div className="flex min-h-[calc(100vh-44px)] flex-col bg-[#F7FBFF] pb-16 transition-colors dark:bg-slate-900 sm:pb-4">
      <h1 className="justi-title-strip">Configuración de Empresa</h1>

      <div className="mx-auto w-full max-w-[1100px] flex-1 space-y-4 p-3 sm:p-4">
        <button
          type="button"
          onClick={() => onNavigate('BIENVENIDO')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a empresas
        </button>

        {!activeCompanyId ? (
          <div className="justi-alert-error" role="alert">
            Selecciona una empresa antes de abrir su configuración.
          </div>
        ) : isActiveBrandingLoaded ? (
          <BrandingCustomizerCard token={token} />
        ) : (
          <div
            className={
              loading
                ? 'rounded-lg border border-sky-300 bg-sky-50 p-4 text-sm text-sky-800 dark:border-sky-800 dark:bg-sky-950/30 dark:text-sky-200'
                : 'justi-alert-error'
            }
            role={loading ? 'status' : 'alert'}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span>
                {loading
                  ? 'Cargando la identidad visual de la empresa...'
                  : 'No se pudo confirmar la identidad visual de esta empresa.'}
              </span>
              <button
                type="button"
                onClick={() => void reloadBranding(activeCompanyId)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg border border-current px-3 py-2 text-xs font-semibold disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
                />
                Reintentar
              </button>
            </div>
          </div>
        )}
      </div>

      <JustiFooter className="mt-8" />
    </div>
  );
};
