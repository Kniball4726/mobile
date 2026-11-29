import React from 'react';
import { JustiFooter } from '../../components/JustiFooter';
import { BranchType, CustomerItem } from '../../types/domain.types';
import { CustomerFilterBar } from './components/CustomerFilterBar';
import { CustomerList } from './components/CustomerList';
import { CustomerModal } from './components/CustomerModal';
import { CrmReportModal } from './CrmReportModal';
import { useCustomersManagement } from './hooks/useCustomersManagement';

interface ClientesViewProps {
  token: string;
  canSell?: boolean;
  userBranch?: BranchType;
  isBranchLocked?: boolean;
  onSelectCustomerForSale: (customer: CustomerItem) => void;
}

export const ClientesView: React.FC<ClientesViewProps> = ({
  token,
  canSell = true,
  userBranch = 'LOCALES',
  isBranchLocked = true,
  onSelectCustomerForSale,
}) => {
  const crm = useCustomersManagement({
    token,
    userBranch,
    isBranchLocked,
  });

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-4 transition-colors">
      <div className="justi-title-strip">Clientes</div>

      <div className="p-2 sm:p-4 space-y-2.5 flex-1 max-w-[1440px] w-full mx-auto">
        {crm.error && <div className="justi-alert-error">{crm.error}</div>}
        {crm.successMsg && (
          <div className="justi-alert-success">{crm.successMsg}</div>
        )}

        {/* 1. Barra de Filtros, Reporte y Exportación CSV */}
        <CustomerFilterBar
          userBranch={userBranch}
          selectedBranch={crm.selectedBranch}
          setSelectedBranch={crm.setSelectedBranch}
          isBranchLocked={isBranchLocked}
          onlyWithDiscount={crm.onlyWithDiscount}
          setOnlyWithDiscount={crm.setOnlyWithDiscount}
          onOpenReport={() => crm.setIsReportOpen(true)}
          onNewCustomer={crm.openNewCustomerModal}
          onExportCsv={crm.handleExportCsv}
        />

        {/* 2. Listado de Clientes con Paginación */}
        <CustomerList
          customers={crm.customers}
          visibleCustomers={crm.customers}
          pageSize={crm.pageSize}
          setPageSize={crm.setPageSize}
          currentPage={crm.currentPage}
          hasNextPage={crm.hasNextPage}
          onPageChange={crm.setCurrentPage}
          searchQuery={crm.searchQuery}
          setSearchQuery={crm.setSearchQuery}
          loading={crm.loading}
          canSell={canSell}
          userBranch={userBranch}
          onOpenEditCustomer={crm.openEditCustomerModal}
          onOpenEditDiscount={crm.openEditDiscountModal}
          onDeleteCustomer={crm.handleDeleteCustomer}
          onSelectCustomerForSale={onSelectCustomerForSale}
        />

        <JustiFooter className="mt-8" />
      </div>

      {/* 3. Modal de Alta y Edición de Cliente / Descuento */}
      <CustomerModal
        isOpen={crm.isModalOpen}
        modalMode={crm.modalMode}
        editingCustomer={crm.editingCustomer}
        formFullName={crm.formFullName}
        setFormFullName={crm.setFormFullName}
        formEmail={crm.formEmail}
        setFormEmail={crm.setFormEmail}
        formDni={crm.formDni}
        setFormDni={crm.setFormDni}
        formTaxId={crm.formTaxId}
        setFormTaxId={crm.setFormTaxId}
        formIvaCondition={crm.formIvaCondition}
        setFormIvaCondition={crm.setFormIvaCondition}
        formDiscount={crm.formDiscount}
        setFormDiscount={crm.setFormDiscount}
        selectedBranch={crm.selectedBranch}
        setSelectedBranch={crm.setSelectedBranch}
        userBranch={userBranch}
        isBranchLocked={isBranchLocked}
        saving={crm.saving}
        onSave={crm.handleSaveCustomer}
        onClose={() => crm.setIsModalOpen(false)}
      />

      {/* 4. Modal de Reporte de Rendimiento CRM */}
      <CrmReportModal
        isOpen={crm.isReportOpen}
        customers={crm.customers}
        onClose={() => crm.setIsReportOpen(false)}
      />
    </div>
  );
};
