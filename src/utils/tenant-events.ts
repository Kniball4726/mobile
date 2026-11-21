/**
 * Bus de eventos y persistencia local para el contexto multi-tenant del rol MASTER.
 */

export const ACTIVE_COMPANY_STORAGE_KEY = 'justi_master_active_company';
export const COMPANY_CHANGED_EVENT = 'justi:company-changed';

export function getStoredCompanyId(): string {
  try {
    return localStorage.getItem(ACTIVE_COMPANY_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setActiveCompanyId(companyId: string): void {
  try {
    if (companyId) {
      localStorage.setItem(ACTIVE_COMPANY_STORAGE_KEY, companyId);
    } else {
      localStorage.removeItem(ACTIVE_COMPANY_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }

  window.dispatchEvent(
    new CustomEvent(COMPANY_CHANGED_EVENT, {
      detail: { companyId },
    }),
  );
}

export function subscribeCompanyChange(
  handler: (companyId: string) => void,
): () => void {
  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<{ companyId?: string }>;
    handler(customEvent.detail?.companyId || '');
  };
  window.addEventListener(COMPANY_CHANGED_EVENT, listener);
  return () => window.removeEventListener(COMPANY_CHANGED_EVENT, listener);
}
