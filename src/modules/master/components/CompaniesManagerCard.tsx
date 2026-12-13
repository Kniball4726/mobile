import React from 'react';
import { Building2, Plus, RefreshCw } from 'lucide-react';
import { useCompaniesManager } from '../hooks/useCompaniesManager';
import { CompanyCardItem } from './CompanyCardItem';
import { CreateCompanyModal } from './CreateCompanyModal';
import { MasterStatusAlerts } from './MasterStatusAlerts';

interface CompaniesManagerCardProps {
  token: string;
  onConfigureCompany: (companyId: string) => void;
}

export const CompaniesManagerCard: React.FC<CompaniesManagerCardProps> = ({
  token,
  onConfigureCompany,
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
    handleToggleStatus,
    handleTogglePosPause,
    handleCreateCompany,
  } = useCompaniesManager(token);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow border border-slate-200 dark:border-slate-700 p-5 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-200 dark:border-slate-700 pb-3">
        <div className="flex items-center gap-2">
          <Building2 className="h-6 w-6 text-blue-600 dark:text-sky-400" />
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Gestión de Empresas (Multi-Tenant)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Administra múltiples perfiles de empresas, sus CUITs y marcas
              independientes.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchCompanies}
            disabled={loading}
            className="p-2 rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
            title="Refrescar lista"
            aria-label="Refrescar lista de empresas"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow transition"
          >
            <Plus className="h-4 w-4" />
            <span>Nueva Empresa</span>
          </button>
        </div>
      </div>

      <MasterStatusAlerts error={error} success={success} />

      {loading && companies.length === 0 ? (
        <div className="py-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
          <RefreshCw className="h-6 w-6 animate-spin text-blue-500" />
          <p className="text-xs">Cargando empresas registradas...</p>
        </div>
      ) : companies.length === 0 ? (
        <div className="py-8 text-center text-slate-500 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
          <Building2 className="h-8 w-8 mx-auto mb-2 text-slate-400 opacity-60" />
          <p className="text-sm font-semibold">
            No hay empresas registradas aún.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Crea la primera empresa con el botón «Nueva Empresa».
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companies.map((company) => (
            <CompanyCardItem
              key={company._id}
              company={company}
              onToggleStatus={handleToggleStatus}
              onTogglePosPause={handleTogglePosPause}
              onConfigure={(selectedCompany) =>
                onConfigureCompany(selectedCompany._id)
              }
            />
          ))}
        </div>
      )}

      <CreateCompanyModal
        isOpen={isModalOpen}
        creating={creating}
        formValues={formValues}
        onChangeField={updateField}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateCompany}
      />
    </div>
  );
};
