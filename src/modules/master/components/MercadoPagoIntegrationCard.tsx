import React from 'react';
import { CreditCard, QrCode } from 'lucide-react';
import { MaskedMercadoPagoSettings } from '../../../types/domain.types';
import {
  IntegrationBadgeTone,
  IntegrationCardShell,
} from './IntegrationCardShell';
import { MercadoPagoCredentialsFields } from './MercadoPagoCredentialsFields';
import { MercadoPagoTestResultBanner } from './MercadoPagoTestResultBanner';

interface MercadoPagoIntegrationCardProps {
  mpSettings: MaskedMercadoPagoSettings | null;
  mpEnabled: boolean;
  setMpEnabled: (val: boolean) => void;
  mpSandbox: boolean;
  setMpSandbox: (val: boolean) => void;
  mpPublicKey: string;
  setMpPublicKey: (val: string) => void;
  mpAccessToken: string;
  setMpAccessToken: (val: string) => void;
  mpWebhookSecret: string;
  setMpWebhookSecret: (val: string) => void;
  mpPosId: string;
  setMpPosId: (val: string) => void;
  showMpToken: boolean;
  setShowMpToken: (val: boolean) => void;
  testingMp: boolean;
  savingMp: boolean;
  mpTestResult: { success: boolean; message: string; nickname?: string } | null;
  onTestConnection: () => void;
  onSave: (e: React.FormEvent) => void;
}

export const MercadoPagoIntegrationCard: React.FC<
  MercadoPagoIntegrationCardProps
> = ({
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
  onTestConnection,
  onSave,
}) => {
  const badgeTone: IntegrationBadgeTone = mpEnabled
    ? mpSandbox
      ? 'amber'
      : 'emerald'
    : 'neutral';

  const badgeLabel = mpEnabled
    ? mpSandbox
      ? 'MODO SANDBOX (PRUEBAS)'
      : 'PRODUCCIÓN ACTIVA'
    : 'DESHABILITADO';

  return (
    <IntegrationCardShell
      borderClassName="border-[#009EE3] dark:border-sky-700"
      headerBgClassName="bg-[#009EE3]"
      icon={<QrCode className="h-4 w-4" />}
      title="Pasarela Mercado Pago (QR Dinámico & APIs de Cobro)"
      badgeLabel={badgeLabel}
      badgeTone={badgeTone}
      notice={
        <>
          Esta pasarela permite al superusuario{' '}
          <strong className="text-[#009EE3]">MASTER</strong> configurar las
          credenciales de su cuenta de Mercado Pago Developers. El Punto de
          Venta generará automáticamente órdenes con QR interoperable y
          verificará pagos en tiempo real. Los tokens de acceso se almacenan
          enmascarados bajo estricta política Zero-Knowledge.
        </>
      }
      testResultBanner={<MercadoPagoTestResultBanner result={mpTestResult} />}
      toggles={[
        {
          id: 'mpEnabledCheck',
          label: 'Habilitar Mercado Pago en Punto de Venta (POS)',
          checked: mpEnabled,
          onChange: setMpEnabled,
          accentClassName: 'text-[#009EE3] focus:ring-[#009EE3]',
        },
        {
          id: 'mpSandboxCheck',
          label: 'Modo Sandbox (Credenciales TEST-... para pruebas)',
          checked: mpSandbox,
          onChange: setMpSandbox,
          accentClassName: 'text-[#009EE3] focus:ring-[#009EE3]',
        },
      ]}
      testing={testingMp}
      testDisabled={testingMp || !mpAccessToken}
      testingLabel="Verificando con MP..."
      testLabel="Probar Conexión con Mercado Pago"
      onTestConnection={onTestConnection}
      saving={savingMp}
      saveLabel="Guardar Credenciales Mercado Pago"
      saveIcon={<CreditCard className="h-3.5 w-3.5" />}
      onSave={onSave}
    >
      <MercadoPagoCredentialsFields
        mpSettings={mpSettings}
        mpAccessToken={mpAccessToken}
        setMpAccessToken={setMpAccessToken}
        mpPublicKey={mpPublicKey}
        setMpPublicKey={setMpPublicKey}
        mpWebhookSecret={mpWebhookSecret}
        setMpWebhookSecret={setMpWebhookSecret}
        mpPosId={mpPosId}
        setMpPosId={setMpPosId}
        showMpToken={showMpToken}
        setShowMpToken={setShowMpToken}
      />
    </IntegrationCardShell>
  );
};
