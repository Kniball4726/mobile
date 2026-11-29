import React, { useCallback, useEffect, useState } from 'react';
import { CrmApi } from '../../../services/api.service';
import {
  BranchType,
  CustomerItem,
  CustomerIvaCondition,
} from '../../../types/domain.types';
import { downloadCsv } from '../../../utils/csv';
import { getErrorMessage } from '../../../utils/error-handler';
import { getCustomerInternalNumber } from '../utils/customer-helpers';

interface UseCustomersManagementParams {
  token: string;
  userBranch?: BranchType;
  isBranchLocked?: boolean;
}

export function useCustomersManagement({
  token,
  userBranch = 'LOCALES',
  isBranchLocked = true,
}: UseCustomersManagementParams) {
  const [customers, setCustomers] = useState<CustomerItem[]>([]);
  const [selectedBranch, setSelectedBranchState] =
    useState<BranchType>(userBranch);
  const [searchQuery, setSearchQueryState] = useState('');
  const [onlyWithDiscount, setOnlyWithDiscountState] = useState(false);
  const [pageSize, setPageSizeState] = useState<number>(10);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'discount'>(
    'create',
  );
  const [editingCustomer, setEditingCustomer] = useState<CustomerItem | null>(
    null,
  );
  const [formFullName, setFormFullName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formDni, setFormDni] = useState('');
  const [formTaxId, setFormTaxId] = useState('');
  const [formIvaCondition, setFormIvaCondition] =
    useState<CustomerIvaCondition>('CONSUMIDOR_FINAL');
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
    void loadCustomers();
  }, [loadCustomers]);

  const normalizeIvaCondition = (
    raw?: string | null,
  ): CustomerIvaCondition => {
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
    setModalMode('create');
    setFormFullName('');
    setFormEmail('');
    setFormDni('');
    setFormTaxId('');
    setFormIvaCondition('CONSUMIDOR_FINAL');
    setFormDiscount('15');
    setIsModalOpen(true);
  };

  const openEditCustomerModal = (customer: CustomerItem) => {
    setEditingCustomer(customer);
    setModalMode('edit');
    setFormFullName(customer.fullName);
    setFormEmail(customer.email);
    setFormDni(customer.dni ?? '');
    setFormTaxId(customer.taxId ?? '');
    setFormIvaCondition(normalizeIvaCondition(customer.ivaCondition));
    setFormDiscount(String(customer.activeDiscount?.percentage ?? 0));
    setIsModalOpen(true);
  };

  const openEditDiscountModal = (customer: CustomerItem) => {
    setEditingCustomer(customer);
    setModalMode('discount');
    setFormFullName(customer.fullName);
    setFormEmail(customer.email);
    setFormDni(customer.dni ?? '');
    setFormTaxId(customer.taxId ?? '');
    setFormIvaCondition(normalizeIvaCondition(customer.ivaCondition));
    setFormDiscount(String(customer.activeDiscount?.percentage ?? 0));
    setIsModalOpen(true);
  };

  const handleDeleteCustomer = async (customer: CustomerItem) => {
    const confirmed = window.confirm(
      `¿Está seguro de que desea eliminar al cliente "${customer.fullName}" del CRM?`,
    );
    if (!confirmed) return;

    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    try {
      await CrmApi.deleteCustomer(token, customer._id);
      setSuccessMsg(`Cliente "${customer.fullName}" eliminado correctamente.`);
      await loadCustomers();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'No se pudo eliminar el cliente.'));
    } finally {
      setLoading(false);
    }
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
      if (modalMode === 'edit' && editingCustomer) {
        await CrmApi.updateCustomer(token, editingCustomer._id, {
          fullName: formFullName.trim(),
          email: formEmail.trim().toLowerCase(),
          discountPercentage: parsedDiscount,
          branch: selectedBranch,
          ...fiscalPayload,
        });
        setSuccessMsg(
          `Cliente "${formFullName.trim()}" modificado correctamente.`,
        );
      } else if (modalMode === 'discount' && editingCustomer) {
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

  return {
    customers,
    selectedBranch,
    setSelectedBranch,
    searchQuery,
    setSearchQuery,
    onlyWithDiscount,
    setOnlyWithDiscount,
    pageSize,
    setPageSize,
    currentPage,
    setCurrentPage,
    loading,
    error,
    successMsg,
    loadCustomers,
    isModalOpen,
    setIsModalOpen,
    modalMode,
    editingCustomer,
    formFullName,
    setFormFullName,
    formEmail,
    setFormEmail,
    formDni,
    setFormDni,
    formTaxId,
    setFormTaxId,
    formIvaCondition,
    setFormIvaCondition,
    formDiscount,
    setFormDiscount,
    saving,
    isReportOpen,
    setIsReportOpen,
    openNewCustomerModal,
    openEditCustomerModal,
    openEditDiscountModal,
    handleDeleteCustomer,
    handleSaveCustomer,
    handleExportCsv,
    hasNextPage: customers.length >= pageSize,
  };
}
