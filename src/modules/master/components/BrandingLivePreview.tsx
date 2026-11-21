import React from 'react';
import { Eye } from 'lucide-react';

interface BrandingLivePreviewProps {
  logoUrl: string;
  companyName: string;
  slogan: string;
}

export const BrandingLivePreview: React.FC<BrandingLivePreviewProps> = ({
  logoUrl,
  companyName,
  slogan,
}) => {
  return (
    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-2 mb-3">
        <Eye className="h-4 w-4 text-slate-600 dark:text-slate-300" />
        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
          Previsualización en Vivo de la Marca
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Preview sobre fondo celeste (como en Login Claro) */}
        <div className="p-4 rounded-lg bg-[#DCEAF7] border border-[#C6DDF2] flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-2">
            Fondo Claro (Pantalla de Ingreso)
          </span>
          <img
            src={logoUrl}
            alt="Preview"
            className="h-16 w-16 object-contain drop-shadow-md mb-2"
          />
          <p className="font-extrabold text-sm text-slate-800 tracking-wide">
            {companyName || 'Nombre Empresa'}
          </p>
          <p className="text-[9px] text-slate-600 font-semibold uppercase tracking-wider">
            {slogan || 'Eslogan de la Empresa'}
          </p>
        </div>

        {/* Preview sobre fondo azul marino (como en Topbar / Modo Noche) */}
        <div className="p-4 rounded-lg bg-gradient-to-r from-[#1B5E91] to-[#2563EB] border border-blue-400/40 flex flex-col items-center justify-center text-center text-white">
          <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider mb-2">
            Barra Superior / Modo Noche
          </span>
          <img
            src={logoUrl}
            alt="Preview"
            className="h-16 w-16 object-contain drop-shadow-md mb-2"
          />
          <p className="font-extrabold text-sm text-white tracking-wide">
            {companyName || 'Nombre Empresa'}
          </p>
          <p className="text-[9px] text-blue-100 font-semibold uppercase tracking-wider">
            {slogan || 'Eslogan de la Empresa'}
          </p>
        </div>
      </div>
    </div>
  );
};
