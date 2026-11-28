import React, { useCallback, useEffect, useState } from 'react';
import { JustiFooter } from '../../components/JustiFooter';
import { CrmApi } from '../../services/api.service';
import { BranchType, CustomerItem } from '../../types/domain.types';
import { downloadCsv } from '../../utils/csv';
import { getErrorMessage } from '../../utils/error-handler';
import { CustomerFilterBar } from './components/CustomerFilterBar';
import { CustomerList } from './components/CustomerList';
import { CustomerModal } from './components/CustomerModal';
import { CrmReportModal } from './CrmReportModal';
import { getCustomerInternalNumber } from './utils/customer-helpers';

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
  const [customers, setCustomers] = useState<CustomerItem[]>([]);
  const [selectedBranch, setSelectedBranchState] = useState<BranchType>(userBranch);
  const [searchQuery, setSearchQueryState] = useState('');
  const [onlyWithDiscount, setOnlyWithDiscountState] = useState(false);
  const [pageSize, setPageSizeState] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<CustomerItem | null>(
    null,
  );
  const [formFullName, setFormFullName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formDni, setFormDni] = useState('');
  const [formTaxId, setFormTaxId] = useState('');
  const [formIvaCondition, setFormIvaCondition] = useState<
    | 'CONSUMIDOR_FINAL'
    | 'MONOTRIBUTO'
    | 'RESPONSABLE_INSCRIPTO'
    | 'EXENTO'
  >('CONSUMIDOR_FINAL');
  const [formDiscount, setFormDiscount] = useState('15');
  const [saving, setSaving] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const setSelectedBranch = useCallback((branch: BranchType) => {
    setSelectedBranchState(branch);
    setCurrentPage(1);
  }, []);

  const setSearchQuery = useCallback((q: string) => {
    setSearchQueryState(q);
    setCurrentPage(1);
  }, []);

  const setOnlyWithDiscount = useCallback((val: boolean) => {
    setOnlyWithDiscountState(val);
    setCurrentPage(1);
  }, []);

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setCurrentPage(1);
  }, []);

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await CrmApi.searchCustomers(
        token,
        searchQuery,
        onlyWithDiscount,
        isBranchLocked ? undefined : selectedBranch,
        pageSize,
        currentPage,
      );
      setCustomers(list);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al consultar clientes CRM'));
    } finally {
      setLoading(false);
    }
  }, [
    token,
    searchQuery,
    onlyWithDiscount,
    isBranchLocked,
    selectedBranch,
    pageSize,
    currentPage,
  ]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const normalizeIvaCondition = (
    raw?: string | null,
  ):
    | 'CONSUMIDOR_FINAL'
    | 'MONOTRIBUTO'
    | 'RESPONSABLE_INSCRIPTO'
    | 'EXENTO' => {
    if (
      raw === 'MONOTRIBUTO' ||
      raw === 'RESPONSABLE_INSCRIPTO' ||
      raw === 'EXENTO'
    ) {
      return raw;
    }
    return 'CONSUMIDOR_FINAL';
  };

  const openNewCustomerModal = () => {
    setEditingCustomer(null);
    setFormFullName('');
    setFormEmail('');
    setFormDni('');
    setFormTaxId('');
    setFormIvaCondition('CONSUMIDOR_FINAL');
    setFormDiscount('15');
    setIsModalOpen(true);
  };

  const openEditDiscountModal = (customer: CustomerItem) => {
    setEditingCustomer(customer);
    setFormFullName(customer.fullName);
    setFormEmail(customer.email);
    setFormDni(customer.dni ?? '');
    setFormTaxId(customer.taxId ?? '');
    setFormIvaCondition(normalizeIvaCondition(customer.ivaCondition));
    setFormDiscount(String(customer.activeDiscount?.percentage ?? 0));
    setIsModalOpen(true);
  };

  const handleSaveCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccessMsg(null);

    const parsedDiscount = Math.min(
      100,
      Math.max(0, Number(formDiscount) || 0),
    );
    const fiscalPayload = {
      dni: formDni.trim() || null,
      taxId: formTaxId.trim() || null,
      ivaCondition: formIvaCondition,
    };

    try {
      if (editingCustomer) {
        await CrmApi.assignDiscount(
          token,
          editingCustomer._id,
          parsedDiscount,
          fiscalPayload,
        );
        setSuccessMsg(
          `Descuento de un solo uso (${parsedDiscount}%) actualizado para ${editingCustomer.fullName}.`,
        );
      } else {
        await CrmApi.registerOrUpdateCustomer(token, {
          fullName: formFullName.trim(),
          email: formEmail.trim().toLowerCase(),
          discountPercentage: parsedDiscount,
          branch: selectedBranch,
          ...fiscalPayload,
        });
        setSuccessMsg(
          `Cliente "${formFullName.trim()}" registrado con ${parsedDiscount}% de descuento activo.`,
        );
      }
      setIsModalOpen(false);
      await loadCustomers();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'No se pudo guardar el cliente.'));
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    downloadCsv({
      filename: 'clientes_crm_justi.csv',
      headers: [
        'Nro_Interno',
        'Cliente',
        'Email',
        'DNI',
        'CUIT',
        'Condicion_IVA',
        'Descuento_CRM_%',
        'Estado_Descuento',
        'Fecha_Hora_Asignacion',
        'Sucursal',
      ],
      rows: customers.map((c, idx) => [
        getCustomerInternalNumber(idx, 2500),
        c.fullName,
        c.email,
        c.dni || '',
        c.taxId || '',
        c.ivaCondition || 'CONSUMIDOR_FINAL',
        c.activeDiscount?.percentage ?? 0,
        c.activeDiscount?.isAvailable ? 'DISPONIBLE' : 'CONSUMIDO',
        c.activeDiscount?.assignedAt || c.createdAt,
        c.branch || userBranch,
      ]),
      delimiter: ',',
    });
  };

  const hasNextPage = customers.length >= pageSize;
  const visibleCustomers = customers;

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] dark:bg-slate-900 pb-24 sm:pb-4 transition-colors">
      <div className="justi-title-strip">Clientes</div>

      <div className="p-2 sm:p-4 space-y-2.5 flex-1 max-w-[1440px] w-full mx-auto">
        {error && <div className="justi-alert-error">{error}</div>}
        {successMsg && <div className="justi-alert-success">{successMsg}</div>}

        <CustomerFilterBar
          userBranch={userBranch}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          isBranchLocked={isBranchLocked}
          onlyWithDiscount={onlyWithDiscount}
          setOnlyWithDiscount={setOnlyWithDiscount}
          onOpenReport={() => setIsReportOpen(true)}
          onNewCustomer={openNewCustomerModal}
          onExportCsv={handleExportCsv}
        />

        <CustomerList
          customers={customers}
          visibleCustomers={visibleCustomers}
          pageSize={pageSize}
          setPageSize={setPageSize}
          currentPage={currentPage}
          hasNextPage={hasNextPage}
          onPageChange={setCurrentPage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          loading={loading}
          canSell={canSell}
          userBranch={userBranch}
          onOpenEditDiscount={openEditDiscountModal}
          onSelectCustomerForSale={onSelectCustomerForSale}
        />

        <JustiFooter className="mt-8" />
      </div>

      <CrmReportModal
        isOpen={isReportOpen}
        customers={customers}
        onClose={() => setIsReportOpen(false)}
      />

      <CustomerModal
        isOpen={isModalOpen}
        editingCustomer={editingCustomer}
        formFullName={formFullName}
        setFormFullName={setFormFullName}
        formEmail={formEmail}
        setFormEmail={setFormEmail}
        formDni={formDni}
        setFormDni={setFormDni}
        formTaxId={formTaxId}
        setFormTaxId={setFormTaxId}
        formIvaCondition={formIvaCondition}
        setFormIvaCondition={setFormIvaCondition}
        formDiscount={formDiscount}
        setFormDiscount={setFormDiscount}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
        userBranch={userBranch}
        isBranchLocked={isBranchLocked}
        saving={saving}
        onSave={handleSaveCustomer}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
