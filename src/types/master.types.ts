export interface GlobalSystemSettings {
  key: 'GLOBAL_CONFIG';
  businessName: string;
  receiptFooterText: string | null;
  maxCrmDiscountPercentage: number;
  defaultTaxRateBasisPoints: number;
  maintenanceMode: {
    posPaused: boolean;
    crmPaused: boolean;
    reason: string | null;
  };
}

export interface MaskedMercadoPagoSettings {
  isEnabled: boolean;
  isSandbox: boolean;
  publicKey: string | null;
  accessTokenMasked: string | null;
  hasAccessToken: boolean;
  hasWebhookSecret: boolean;
  posId: string | null;
  userId: string | null;
  updatedAt: string | null;
}

export interface TestMpConnectionResult {
  success: boolean;
  status: 'ACTIVE' | 'ERROR';
  collectorId: number;
  nickname: string;
  email: string;
  siteId: string;
  message: string;
}

export interface AfipCertStatus {
  expiresAt: string;
  daysRemaining: number;
  isExpired: boolean;
  subjectCn: string | null;
}

export interface MaskedAfipSettings {
  isEnabled: boolean;
  isProduction: boolean;
  cuit: string | null;
  puntoVenta: number | null;
  hasCert: boolean;
  certPreview: string | null;
  certStatus?: AfipCertStatus | null;
  hasPrivateKey: boolean;
  privateKeyMasked: string | null;
  defaultConcepto: number;
  defaultCbteTipo: number;
  updatedAt: string | null;
}

export interface TestAfipConnectionResult {
  success: boolean;
  message: string;
  environment: 'Homologación (Testing)' | 'Producción';
  cuit: string | null;
  servers?: {
    appServer: string;
    dbServer: string;
    authServer: string;
  };
  diagnostics?: {
    cuitValid: boolean;
    hasCert: boolean;
    hasPrivateKey: boolean;
    latencyMs?: number;
  };
}

export interface ApiKeyRecord {
  _id?: string;
  id?: string;
  name: string;
  apiKey?: string;
  keyPrefix: string;
  scopes: string[];
  isActive?: boolean;
  expiresAt: string | null;
  lastUsedAt?: string | null;
  createdAt: string;
}

export interface AuditLogRecord {
  _id: string;
  companyId?: string | null;
  action: string;
  actorType: 'USER' | 'API_KEY';
  actorIdentifier: string;
  targetCollection: string | null;
  targetId: string | null;
  createdAt: string;
}

export type WebhookEventType =
  | 'sale.completed'
  | 'sale.cancelled'
  | 'customer.discount_assigned';

export interface WebhookRecord {
  _id: string;
  companyId?: string | null;
  name: string;
  targetUrl: string;
  signingSecret: string;
  events: WebhookEventType[];
  isActive: boolean;
  lastTriggeredAt?: string | null;
  lastStatusCode?: number | null;
  lastError?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface WebhookTestResult {
  id: string;
  delivered: boolean;
  statusCode: number | null;
  latencyMs: number;
  error?: string | null;
}

export interface CompanyBranding {
  logoUrl?: string | null;
  bannerUrl?: string | null;
  primaryColor?: string | null;
  slogan?: string | null;
  customSvg?: string | null;
}

export interface CompanyRecord {
  _id: string;
  name: string;
  legalName: string;
  cuit: string;
  cuitFormatted: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
  address: string | null;
  phone: string | null;
  email: string | null;
  branding: CompanyBranding;
  isDefault: boolean;
  afipEnabled: boolean;
  mercadoPagoEnabled: boolean;
  posPaused?: boolean;
  posPausedReason?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PublicBrandingInfo {
  companyId: string;
  companyName: string;
  legalName: string;
  cuit: string;
  slogan: string;
  logoUrl: string;
  bannerUrl: string;
  primaryColor: string;
  customSvg: string | null;
  status: string;
}
