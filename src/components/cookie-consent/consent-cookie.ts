import { CookiesConstants } from '@/constants/cookies';

const CONSENT_VALUE = 'acknowledged';

/**
 * Read/write helpers for the cookie-notice acknowledgement. Written from the
 * browser (see `components/ui/sidebar.tsx` for the same `document.cookie`
 * precedent), so this module must only ever run in a Client Component.
 */
export const hasAcknowledgedCookies = (): boolean => {
  if (typeof document === 'undefined') {
    return false;
  }

  return document.cookie
    .split('; ')
    .some(
      (cookie) =>
        cookie.trim() ===
        `${CookiesConstants.COOKIE_CONSENT}=${CONSENT_VALUE}`,
    );
};

export const acknowledgeCookies = (): void => {
  document.cookie = [
    `${CookiesConstants.COOKIE_CONSENT}=${CONSENT_VALUE}`,
    `path=${CookiesConstants.COOKIE_CONSENT_PATH}`,
    `max-age=${CookiesConstants.COOKIE_CONSENT_MAX_AGE}`,
    'SameSite=Lax',
  ].join('; ');
};

export const forgetCookiesAcknowledgement = (): void => {
  document.cookie = [
    `${CookiesConstants.COOKIE_CONSENT}=`,
    `path=${CookiesConstants.COOKIE_CONSENT_PATH}`,
    'max-age=0',
    'SameSite=Lax',
  ].join('; ');
};
