import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MasterApi } from '../../../services/api';
import { CompanyRecord } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

export interface CreateCompanyFormValues {
  name: string;
  legalName: string;
  cuit: string;
  email: string;
  phone: string;
  address: string;
  logoUrl: string;
}

const INITIAL_FORM_VALUES: CreateCompanyFormValues = {
  name: '',
  legalName: '',
  cuit: '',
  email: '',
  phone: '',
  address: '',
  logoUrl: '/justi-logo.svg',
};

export function useCompaniesManager(token: string) {
  const [companies, setCompanies] = useState<CompanyRecord[]>([]);
  const [loading, setLoading] = useState(Boolean(token));
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [formValues, setFormValues] =
    useState<CreateCompanyFormValues>(INITIAL_FORM_VALUES);

  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const showTransientSuccess = useCallback((message: string, ms: number) => {
    setSuccess(message);
    if (successTimeoutRef.current) {
      clearTimeout(successTimeoutRef.current);
    }
    successTimeoutRef.current = setTimeout(() => setSuccess(null), ms);
  }, []);

  const fetchCompanies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await MasterApi.listCompanies(token);
      setCompanies(data || []);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Error al cargar el listado de empresas.'));
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void fetchCompanies();
  }, [fetchCompanies]);

  const updateField = useCallback(
    <K extends keyof CreateCompanyFormValues>(
      field: K,
      value: CreateCompanyFormValues[K],
    ) => {
      setFormValues((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleToggleStatus = useCallback(
    async (company: CompanyRecord) => {
      try {
        const updated = await MasterApi.toggleCompanyStatus(token, company._id);
        setCompanies((prev) =>
          prev.map((c) => (c._id === updated._id ? updated : c)),
        );
        showTransientSuccess(
          `Estado de "${company.name}" actualizado a ${
            updated.status === 'ACTIVE' ? 'ACTIVA' : 'SUSPENDIDA'
          }`,
          3500,
        );
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'Error al cambiar estado de la empresa.'),
        );
      }
    },
    [token, showTransientSuccess],
  );

  const handleTogglePosPause = useCallback(
    async (company: CompanyRecord) => {
      const nextPaused = !company.posPaused;
      let reason: string | null = null;
      if (nextPaused) {
        const promptReason = window.prompt(
          `Motivo para pausar el POS de "${company.name}" (ej. Inventario anual):`,
          'Inventario en curso',
        );
        if (promptReason === null) return;
        reason = promptReason.trim() || 'Inventario / mantenimiento en curso';
      }
      try {
        const updated = await MasterApi.updateCompany(token, company._id, {
          posPaused: nextPaused,
          posPausedReason: nextPaused ? reason : null,
        });
        setCompanies((prev) =>
          prev.map((c) => (c._id === updated._id ? updated : c)),
        );
        showTransientSuccess(
          nextPaused
            ? `POS de "${company.name}" pausado temporalmente.`
            : `POS de "${company.name}" reanudado.`,
          3500,
        );
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'No se pudo cambiar el estado POS de la empresa.'),
        );
      }
    },
    [token, showTransientSuccess],
  );

  const handleCreateCompany = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setCreating(true);
      setError(null);
      setSuccess(null);

      try {
        const newCompany = await MasterApi.createCompany(token, {
          name: formValues.name.trim(),
          legalName: formValues.legalName.trim(),
          cuit: formValues.cuit.trim(),
          email: formValues.email.trim() || null,
          phone: formValues.phone.trim() || null,
          address: formValues.address.trim() || null,
          branding: {
            logoUrl: formValues.logoUrl.trim() || '/justi-logo.svg',
          },
        });

        setCompanies((prev) => [newCompany, ...prev]);
        showTransientSuccess(
          `¡Empresa "${newCompany.name}" registrada con éxito!`,
          4000,
        );
        setIsModalOpen(false);
        setFormValues((prev) => ({
          ...INITIAL_FORM_VALUES,
          logoUrl: prev.logoUrl,
        }));
      } catch (err: unknown) {
        setError(getErrorMessage(err, 'Error al crear la nueva empresa.'));
      } finally {
        setCreating(false);
      }
    },
    [token, formValues, showTransientSuccess],
  );

  return {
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
  };
}
