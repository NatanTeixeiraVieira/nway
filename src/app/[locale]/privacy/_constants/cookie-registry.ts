import { CookiesConstants } from '@/constants/cookies';

/**
 * Every cookie the platform actually writes, grouped by purpose. Cookie names
 * are literals, not translations — they are what the user sees in the browser.
 * Purpose and retention text lives under `common.privacy.cookiesWeUse.rows`.
 *
 * Keep this in sync with the writers:
 * - auth: the three `auth-tokens.service.ts` in the API (collaborator,
 *   customer, super-admin)
 * - registration: `establishment/register/_actions/steps-action.ts`
 * - interface: `components/ui/sidebar.tsx`
 * - locale: the `next-intl` middleware in `src/proxy.ts`
 * - consent: `components/cookie-consent/consent-cookie.ts`
 */
export const CookieRegistry = [
  {
    id: 'auth',
    names: [
      CookiesConstants.ESTABLISHMENT_ACCESS_TOKEN,
      CookiesConstants.ESTABLISHMENT_REFRESH_TOKEN,
      CookiesConstants.ESTABLISHMENT_SESSION,
      CookiesConstants.CUSTOMER_ACCESS_TOKEN,
      CookiesConstants.CUSTOMER_REFRESH_TOKEN,
      CookiesConstants.CUSTOMER_SESSION,
      CookiesConstants.SUPER_ADMIN_ACCESS_TOKEN,
      CookiesConstants.SUPER_ADMIN_REFRESH_TOKEN,
      CookiesConstants.SUPER_ADMIN_SESSION,
    ],
  },
  { id: 'registration', names: ['register-stablishment'] },
  { id: 'interface', names: ['sidebar_state'] },
  { id: 'locale', names: ['NEXT_LOCALE'] },
  { id: 'consent', names: [CookiesConstants.COOKIE_CONSENT] },
] as const;
