import { COMMON_DOMAINS } from '../constants/crm.constants';

export interface EmailParts {
  username: string;
  selectedDomain: string;
  customDomain: string;
}

export function splitEmailParts(email: string): EmailParts {
  if (!email || !email.includes('@')) {
    return {
      username: email || '',
      selectedDomain: '@gmail.com',
      customDomain: '',
    };
  }

  const [username, ...rest] = email.split('@');
  const domain = `@${rest.join('@')}`;
  const match = COMMON_DOMAINS.find(
    (dom) => dom !== 'OTRO' && dom.toLowerCase() === domain.toLowerCase(),
  );

  if (match) {
    return { username, selectedDomain: match, customDomain: '' };
  }

  return { username, selectedDomain: 'OTRO', customDomain: domain };
}

export function composeEmail(
  username: string,
  domain: string,
  customDomain: string,
): string {
  const trimmedU = username.trim();
  if (!trimmedU) return '';

  if (domain === 'OTRO') {
    const trimmedCustom = customDomain.trim();
    if (!trimmedCustom) return trimmedU.toLowerCase();
    const fullDom = trimmedCustom.startsWith('@')
      ? trimmedCustom
      : `@${trimmedCustom}`;
    return `${trimmedU}${fullDom}`.toLowerCase();
  }

  return `${trimmedU}${domain}`.toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
