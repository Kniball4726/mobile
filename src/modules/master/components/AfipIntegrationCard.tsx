import React from 'react';
import { FileText, Landmark } from 'lucide-react';
import {
  MaskedAfipSettings,
  TestAfipConnectionResult,
} from '../../../types/domain.types';
import { AfipCredentialsFields } from './AfipCredentialsFields';
import { AfipTestResultBanner } from './AfipTestResultBanner';
import {
  IntegrationBadgeTone,
  IntegrationCardShell,
} from './IntegrationCardShell';

interface AfipIntegrationCardProps {
  afipSettings: MaskedAfipSettings | null;
  afipEnabled: boolean;
  setAfipEnabled: (val: boolean) => void;
  afipProduction: boolean;
  setAfipProduction: (val: boolean) => void;
  afipCuit: string;
  setAfipCuit: (val: string) => void;
  afipPuntoVenta: number;
  setAfipPuntoVenta: (val: number) => void;
  afipCert: string;
  setAfipCert: (val: string) => void;
  afipPrivateKey: string;
  setAfipPrivateKey: (val: string) => void;
  afipDefaultConcepto: number;
  setAfipDefaultConcepto: (val: number) => void;
  afipDefaultCbteTipo: number;
  setAfipDefaultCbteTipo: (val: number) => void;
  showAfipKey: boolean;
  setShowAfipKey: (val: boolean) => void;
  testingAfip: boolean;
  savingAfip: boolean;
  afipTestResult: TestAfipConnectionResult | null;
  onTestConnection: () => void;
  onSave: (e: React.FormEvent) => void;
}

export const AfipIntegrationCard: React.FC<AfipIntegrationCardProps> = ({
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
  afipDefaultCbteTipo,
  setAfipDefaultCbteTipo,
  showAfipKey,
  setShowAfipKey,
  testingAfip,
  savingAfip,
  afipTestResult,
  onTestConnection,
  onSave,
}) => {
  const badgeTone: IntegrationBadgeTone = afipEnabled
    ? afipProduction
      ? 'emerald'
      : 'amber'
    : 'neutral';

  const badgeLabel = afipEnabled
    ? afipProduction
      ? 'PRODUCCIÓN FISCAL ACTIVA'
      : 'HOMOLOGACIÓN (PRUEBAS)'
    : 'DESHABILITADO';

  return (
    <IntegrationCardShell
      borderClassName="border-[#204060] dark:border-blue-900"
      headerBgClassName="bg-[#204060]"
      icon={<Landmark className="h-4 w-4 text-sky-300" />}
      title="Facturación Electrónica AFIP / ARCA (WSFEv1 & CAE Fiscal)"
      badgeLabel={badgeLabel}
      badgeTone={badgeTone}
      notice={
        <>
          <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1">
            Responsabilidad Exclusiva de Nivel MASTER:
          </p>
          Esta sección prepara y administra la conexión con los Servicios Web de
          AFIP / ARCA (WSAA y WSFEv1). Al habilitarse, el Punto de Venta
          generará facturas electrónicas oficiales (A, B y C) con CAE y código
          QR normativo (RG 4291/2018). Los certificados y claves privadas se
          resguardan bajo política estricta de{' '}
          <strong className="text-[#1B5E91] dark:text-sky-400">
            Zero-Knowledge
          </strong>
          .
        </>
      }
      testResultBanner={<AfipTestResultBanner result={afipTestResult} />}
      toggles={[
        {
          id: 'afipEnabledCheck',
          label: 'Habilitar Facturación Electrónica en POS',
          checked: afipEnabled,
          onChange: setAfipEnabled,
          accentClassName: 'text-[#204060] focus:ring-[#204060]',
        },
        {
          id: 'afipProductionCheck',
          label:
            'Entorno Producción Real (Desmarcar para Testing / Homologación)',
          checked: afipProduction,
          onChange: setAfipProduction,
          accentClassName: 'text-[#204060] focus:ring-[#204060]',
        },
      ]}
      testing={testingAfip}
      testDisabled={testingAfip}
      testingLabel="Probando Servidores AFIP..."
      testLabel="Probar Conexión con AFIP (FEDummy)"
      onTestConnection={onTestConnection}
      saving={savingAfip}
      saveLabel="Guardar Configuración AFIP"
      saveIcon={<FileText className="h-3.5 w-3.5" />}
      onSave={onSave}
    >
      <AfipCredentialsFields
        afipSettings={afipSettings}
        afipCuit={afipCuit}
        setAfipCuit={setAfipCuit}
        afipPuntoVenta={afipPuntoVenta}
        setAfipPuntoVenta={setAfipPuntoVenta}
        afipDefaultCbteTipo={afipDefaultCbteTipo}
        setAfipDefaultCbteTipo={setAfipDefaultCbteTipo}
        afipCert={afipCert}
        setAfipCert={setAfipCert}
        afipPrivateKey={afipPrivateKey}
        setAfipPrivateKey={setAfipPrivateKey}
        showAfipKey={showAfipKey}
        setShowAfipKey={setShowAfipKey}
      />
    </IntegrationCardShell>
  );
};
