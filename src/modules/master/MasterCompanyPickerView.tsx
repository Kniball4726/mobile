import React, { useEffect, useState } from 'react';
import { Building2, Globe, Plus, RefreshCw } from 'lucide-react';
import { ActiveScreen, MasterTab, TesoreriaTab } from '../../types/domain.types';
import { sortCompaniesForPicker } from './domain/company-picker';
import { CompanyPickerCard } from './components/CompanyPickerCard';
import { JustiFooter } from '../../components/JustiFooter';
import { useCompaniesManager } from './hooks/useCompaniesManager';
import { CreateCompanyModal } from './components/CreateCompanyModal';
import { MasterStatusAlerts } from './components/MasterStatusAlerts';
import {
  getStoredCompanyId,
  setActiveCompanyId,
  subscribeCompanyChange,
} from '../../utils/tenant-events';

interface MasterCompanyPickerViewProps {
  token: string;
  onNavigate: (screen: ActiveScreen, tab?: TesoreriaTab | MasterTab) => void;
}

export const MasterCompanyPickerView: React.FC<MasterCompanyPickerViewProps> = ({
  token,
  onNavigate,
}) => {
  const {
    companies,
    loading,
    error,
    success,
    isModalOpen,
    setIsModalOpen,
    creating,
    formValues,
    updateField,
    fetchCompanies,
    handleCreateCompany,
  } = useCompaniesManager(token);
  const [selectedCompanyId, setSelectedCompanyId] = useState(getStoredCompanyId);

  useEffect(
    () => subscribeCompanyChange(setSelectedCompanyId),
    [],
  );

  const sortedCompanies = sortCompaniesForPicker(companies);

  const enterCompany = (companyId: string) => {
    setActiveCompanyId(companyId);
    onNavigate('MASTER_COMPANY_SETTINGS');
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-16 sm:pb-4 transition-colors">
      <h1 className="justi-title-strip">Panel Master · Selección de Empresa</h1>

      <div className="p-3 sm:p-4 space-y-4 flex-1 max-w-[1440px] w-full mx-auto">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Selecciona una empresa para configurar su identidad visual.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void fetchCompanies()}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Actualizar
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow transition hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Nueva Empresa
            </button>
          </div>
        </div>

        <MasterStatusAlerts error={error} success={success} />

        {loading && sortedCompanies.length === 0 && (
          <div className="py-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
            <RefreshCw className="h-6 w-6 animate-spin text-blue-500" />
            <p className="text-xs">Cargando empresas registradas...</p>
          </div>
        )}

        {!loading && !error && sortedCompanies.length === 0 && (
          <div className="py-8 text-center text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
            <Building2 className="h-8 w-8 mx-auto mb-2 text-slate-400 opacity-60" />
            <p className="text-sm font-semibold">No hay empresas registradas aún.</p>
            <p className="text-xs text-slate-400 mt-1">
              Usa «Nueva Empresa» para registrar la primera o continúa en la vista global.
            </p>
          </div>
        )}

        {sortedCompanies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sortedCompanies.map((company) => (
              <CompanyPickerCard
                key={company._id}
                company={company}
                isSelected={selectedCompanyId === company._id}
                onSelect={() => enterCompany(company._id)}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setActiveCompanyId('');
            onNavigate('MASTER_CONTROL', 'EMPRESAS');
          }}
          className="flex w-full items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-700 dark:text-slate-200 shadow-sm transition hover:bg-slate-50 dark:hover:bg-slate-700"
        >
          <Globe className="h-4 w-4" />
          <span>Vista Global (todas las empresas)</span>
        </button>

        <CreateCompanyModal
          isOpen={isModalOpen}
          creating={creating}
          formValues={formValues}
          onChangeField={updateField}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateCompany}
        />
      </div>

      <JustiFooter className="mt-8" />
    </div>
  );
};
