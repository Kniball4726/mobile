import React from 'react';
import { Palette, RefreshCw, Sparkles } from 'lucide-react';
import { useBrandingCustomizer } from '../hooks/useBrandingCustomizer';
import { BrandingLivePreview } from './BrandingLivePreview';
import { BrandingLogoSelector } from './BrandingLogoSelector';
import { MasterStatusAlerts } from './MasterStatusAlerts';

interface BrandingCustomizerCardProps {
  token: string;
}

export const BrandingCustomizerCard: React.FC<BrandingCustomizerCardProps> = ({
  token,
}) => {
  const form = useBrandingCustomizer(token);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700 p-5 mb-6">
      <div className="flex items-center justify-between mb-4 border-b border-slate-200 dark:border-slate-700 pb-3">
        <div className="flex items-center gap-2">
          <Palette className="h-6 w-6 text-amber-500" />
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Identidad Visual y Marca de la Aplicación
          </h2>
        </div>
        <span className="text-xs bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-semibold px-2.5 py-1 rounded-full border border-amber-300 dark:border-amber-700">
          Personalización en Tiempo Real
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5">
        Configura el nombre comercial, eslogan y el logotipo que verán todos los
        operadores en el Login, barra superior, menú lateral y comprobantes.
      </p>

      <MasterStatusAlerts error={form.error} success={form.success} />

      <form onSubmit={form.handleSave} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nombre Comercial de la App / Empresa
            </label>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => form.setCompanyName(e.target.value)}
              required
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-amber-500 outline-none"
              placeholder="Ej. Mi Empresa POS"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Se visualiza en el título del navegador, login y barra superior.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Razón Social Legal (Para Facturas y Tickets)
            </label>
            <input
              type="text"
              value={form.legalName}
              onChange={(e) => form.setLegalName(e.target.value)}
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-amber-500 outline-none"
              placeholder="Ej. Mi Empresa S.A."
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Eslogan Oficial o Subtítulo
          </label>
          <input
            type="text"
            value={form.slogan}
            onChange={(e) => form.setSlogan(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-amber-500 outline-none"
            placeholder="Ej. ADVANCED TECHNOLOGY IN SPORTS NUTRITION"
          />
        </div>

        <BrandingLogoSelector
          selectedLogoUrl={form.selectedLogoUrl}
          customLogoInput={form.customLogoInput}
          onSelectPreset={form.handleSelectPreset}
          onChangeCustomLogo={form.setCustomLogoInput}
        />

        <BrandingLivePreview
          logoUrl={form.currentPreviewLogo}
          companyName={form.companyName}
          slogan={form.slogan}
        />

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => void form.reloadBranding()}
            disabled={form.saving}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            Restablecer
          </button>
          <button
            type="submit"
            disabled={form.saving}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition disabled:opacity-50"
          >
            {form.saving ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span>Guardando...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Guardar Cambios de Marca</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
