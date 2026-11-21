import React, { useCallback, useState } from 'react';
import { MasterApi } from '../../../services/api';
import { MaskedMercadoPagoSettings } from '../../../types/domain.types';
import { getErrorMessage } from '../../../utils/error-handler';

export interface MercadoPagoTestResult {
  success: boolean;
  message: string;
  nickname?: string;
}

interface UseMercadoPagoConfigOptions {
  token: string;
  selectedCompanyId: string;
  setError: (msg: string | null) => void;
  setSuccess: (msg: string | null) => void;
}

export function useMercadoPagoConfig({
  token,
  selectedCompanyId,
  setError,
  setSuccess,
}: UseMercadoPagoConfigOptions) {
  const [mpSettings, setMpSettings] =
    useState<MaskedMercadoPagoSettings | null>(null);
  const [mpEnabled, setMpEnabled] = useState(false);
  const [mpSandbox, setMpSandbox] = useState(true);
  const [mpPublicKey, setMpPublicKey] = useState('');
  const [mpAccessToken, setMpAccessToken] = useState('');
  const [mpWebhookSecret, setMpWebhookSecret] = useState('');
  const [mpPosId, setMpPosId] = useState('');
  const [showMpToken, setShowMpToken] = useState(false);
  const [testingMp, setTestingMp] = useState(false);
  const [mpTestResult, setMpTestResult] =
    useState<MercadoPagoTestResult | null>(null);
  const [savingMp, setSavingMp] = useState(false);

  const applyMpSettings = useCallback(
    (mpCfg: MaskedMercadoPagoSettings | null) => {
      if (mpCfg) {
        setMpSettings(mpCfg);
        setMpEnabled(Boolean(mpCfg.isEnabled));
        setMpSandbox(mpCfg.isSandbox ?? true);
        setMpPublicKey(mpCfg.publicKey || '');
        setMpAccessToken(mpCfg.accessTokenMasked || '');
        setMpWebhookSecret(mpCfg.hasWebhookSecret ? '••••••••••••••••' : '');
        setMpPosId(mpCfg.posId || '');
      } else {
        setMpSettings(null);
        setMpEnabled(false);
        setMpSandbox(true);
        setMpPublicKey('');
        setMpAccessToken('');
        setMpWebhookSecret('');
        setMpPosId('');
      }
    },
    [],
  );

  const handleSaveMp = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);
      setSavingMp(true);
      try {
        const cleanToken =
          mpAccessToken.trim() && !mpAccessToken.includes('****')
            ? mpAccessToken.trim()
            : undefined;
        const cleanSecret =
          mpWebhookSecret.trim() && !mpWebhookSecret.includes('••••')
            ? mpWebhookSecret.trim()
            : undefined;

        const updated = await MasterApi.updateMercadoPagoSettings(
          token,
          {
            isEnabled: mpEnabled,
            isSandbox: mpSandbox,
            publicKey: mpPublicKey.trim() || null,
            accessToken: cleanToken,
            webhookSecret: cleanSecret,
            posId: mpPosId.trim() || null,
          },
          selectedCompanyId || undefined,
        );

        setMpSettings(updated);
        setSuccess(
          'Configuración de Mercado Pago actualizada exitosamente para la empresa seleccionada bajo política Zero-Knowledge.',
        );
      } catch (err: unknown) {
        setError(
          getErrorMessage(
            err,
            'Error al actualizar credenciales de Mercado Pago.',
          ),
        );
      } finally {
        setSavingMp(false);
      }
    },
    [
      token,
      selectedCompanyId,
      mpEnabled,
      mpSandbox,
      mpPublicKey,
      mpAccessToken,
      mpWebhookSecret,
      mpPosId,
      setError,
      setSuccess,
    ],
  );

  const handleTestMpConnection = useCallback(async () => {
    setError(null);
    setSuccess(null);
    setMpTestResult(null);
    setTestingMp(true);
    try {
      const res = await MasterApi.testMercadoPagoConnection(
        token,
        mpAccessToken && !mpAccessToken.includes('****')
          ? mpAccessToken
          : undefined,
        selectedCompanyId || undefined,
      );
      setMpTestResult({
        success: true,
        message: res.message,
        nickname: res.nickname,
      });
      setSuccess(res.message);
    } catch (err: unknown) {
      const msg = getErrorMessage(
        err,
        'Fallo en la prueba de conexión con Mercado Pago.',
      );
      setMpTestResult({ success: false, message: msg });
      setError(msg);
    } finally {
      setTestingMp(false);
    }
  }, [token, mpAccessToken, selectedCompanyId, setError, setSuccess]);

  return {
    mpSettings,
    mpEnabled,
    setMpEnabled,
    mpSandbox,
    setMpSandbox,
    mpPublicKey,
    setMpPublicKey,
    mpAccessToken,
    setMpAccessToken,
    mpWebhookSecret,
    setMpWebhookSecret,
    mpPosId,
    setMpPosId,
    showMpToken,
    setShowMpToken,
    testingMp,
    savingMp,
    mpTestResult,
    setMpTestResult,
    applyMpSettings,
    handleSaveMp,
    handleTestMpConnection,
  };
}
