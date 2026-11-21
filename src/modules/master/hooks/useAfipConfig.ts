import React, { useCallback, useState } from 'react';
import { MasterApi } from '../../../services/api';
import {
  MaskedAfipSettings,
  TestAfipConnectionResult,
} from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

interface UseAfipConfigOptions {
  token: string;
  selectedCompanyId: string;
  setError: (msg: string | null) => void;
  setSuccess: (msg: string | null) => void;
}

export function useAfipConfig({
  token,
  selectedCompanyId,
  setError,
  setSuccess,
}: UseAfipConfigOptions) {
  const [afipSettings, setAfipSettings] = useState<MaskedAfipSettings | null>(
    null,
  );
  const [afipEnabled, setAfipEnabled] = useState(false);
  const [afipProduction, setAfipProduction] = useState(false);
  const [afipCuit, setAfipCuit] = useState('');
  const [afipPuntoVenta, setAfipPuntoVenta] = useState<number>(1);
  const [afipCert, setAfipCert] = useState('');
  const [afipPrivateKey, setAfipPrivateKey] = useState('');
  const [afipDefaultConcepto, setAfipDefaultConcepto] = useState<number>(1);
  const [afipDefaultCbteTipo, setAfipDefaultCbteTipo] = useState<number>(6);
  const [showAfipKey, setShowAfipKey] = useState(false);
  const [testingAfip, setTestingAfip] = useState(false);
  const [afipTestResult, setAfipTestResult] =
    useState<TestAfipConnectionResult | null>(null);
  const [savingAfip, setSavingAfip] = useState(false);

  const applyAfipSettings = useCallback(
    (afipCfg: MaskedAfipSettings | null, companyCuitDefault?: string | null) => {
      if (afipCfg) {
        setAfipSettings(afipCfg);
        setAfipEnabled(Boolean(afipCfg.isEnabled));
        setAfipProduction(Boolean(afipCfg.isProduction));
        setAfipCuit(afipCfg.cuit || companyCuitDefault || '');
        setAfipPuntoVenta(afipCfg.puntoVenta ?? 1);
        setAfipCert(
          afipCfg.hasCert
            ? afipCfg.certPreview || 'Certificado X.509 configurado en servidor'
            : '',
        );
        setAfipPrivateKey(afipCfg.hasPrivateKey ? '••••••••••••••••' : '');
        setAfipDefaultConcepto(afipCfg.defaultConcepto ?? 1);
        setAfipDefaultCbteTipo(afipCfg.defaultCbteTipo ?? 6);
      } else {
        setAfipSettings(null);
        setAfipEnabled(false);
        setAfipProduction(false);
        setAfipCuit(companyCuitDefault || '');
        setAfipPuntoVenta(1);
        setAfipCert('');
        setAfipPrivateKey('');
        setAfipDefaultConcepto(1);
        setAfipDefaultCbteTipo(6);
      }
    },
    [],
  );

  const handleSaveAfip = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);
      setSavingAfip(true);
      try {
        const cleanCert =
          afipCert.trim() &&
          !afipCert.includes('configurado en servidor') &&
          !afipCert.includes('X.509')
            ? afipCert.trim()
            : undefined;

        const cleanKey =
          afipPrivateKey.trim() && !afipPrivateKey.includes('••••')
            ? afipPrivateKey.trim()
            : undefined;

        const updated = await MasterApi.updateAfipSettings(
          token,
          {
            isEnabled: afipEnabled,
            isProduction: afipProduction,
            cuit: afipCuit.trim() || null,
            puntoVenta: Number(afipPuntoVenta) || 1,
            cert: cleanCert,
            privateKey: cleanKey,
            defaultConcepto: Number(afipDefaultConcepto) || 1,
            defaultCbteTipo: Number(afipDefaultCbteTipo) || 6,
          },
          selectedCompanyId || undefined,
        );

        setAfipSettings(updated);
        setSuccess(
          'Configuración de Facturación AFIP / ARCA actualizada exitosamente para la empresa seleccionada bajo política Zero-Knowledge.',
        );
      } catch (err: unknown) {
        setError(
          getErrorMessage(err, 'Error al actualizar configuración de AFIP.'),
        );
      } finally {
        setSavingAfip(false);
      }
    },
    [
      token,
      selectedCompanyId,
      afipEnabled,
      afipProduction,
      afipCuit,
      afipPuntoVenta,
      afipCert,
      afipPrivateKey,
      afipDefaultConcepto,
      afipDefaultCbteTipo,
      setError,
      setSuccess,
    ],
  );

  const handleTestAfipConnection = useCallback(async () => {
    setError(null);
    setSuccess(null);
    setAfipTestResult(null);
    setTestingAfip(true);
    try {
      const res = await MasterApi.testAfipConnection(
        token,
        {
          cuitOverride: afipCuit.trim() || undefined,
          isProductionOverride: afipProduction,
        },
        selectedCompanyId || undefined,
      );
      setAfipTestResult(res);
      if (res.success) {
        setSuccess(res.message);
      } else {
        setError(res.message);
      }
    } catch (err: unknown) {
      const msg = getErrorMessage(
        err,
        'Fallo en la prueba de conexión con AFIP.',
      );
      setAfipTestResult({
        success: false,
        message: msg,
        environment: afipProduction ? 'Producción' : 'Homologación (Testing)',
        cuit: afipCuit.trim() || null,
      });
      setError(msg);
    } finally {
      setTestingAfip(false);
    }
  }, [token, afipCuit, afipProduction, selectedCompanyId, setError, setSuccess]);

  return {
    afipSettings,
    afipEnabled,
    setAfipEnabled,
    afipProduction,
    setAfipProduction,
    afipCuit,
    setAfipCuit,
    afipPuntoVenta,
    setAfipPuntoVenta,
    afipCert,
    setAfipCert,
    afipPrivateKey,
    setAfipPrivateKey,
    afipDefaultConcepto,
    setAfipDefaultConcepto,
    afipDefaultCbteTipo,
    setAfipDefaultCbteTipo,
    showAfipKey,
    setShowAfipKey,
    testingAfip,
    savingAfip,
    afipTestResult,
    setAfipTestResult,
    applyAfipSettings,
    handleSaveAfip,
    handleTestAfipConnection,
  };
}
