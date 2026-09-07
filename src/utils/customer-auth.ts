import { CookiesConstants } from '@/constants/cookies';
import { cookies } from 'next/headers';
import { isSessionActive } from '@/utils/session-cookie';

/**
 * - 'valid': a live access token cookie is present — safe to render
 *   authenticated UI outright.
 * - 'maybe-stale': no access token (it's short-lived, ~10min), but the
 *   longer-lived optimistic `customer_session` cookie still claims an
 *   active session. This is the common "access token just expired, refresh
 *   token is probably still fine" case, but it's also exactly what a truly
 *   dead session (refresh token expired/revoked too) looks like from
 *   cookies alone — the two can't be told apart without asking the server.
 * - 'anonymous': neither cookie present.
 */
export type CustomerAuthState = 'valid' | 'maybe-stale' | 'anonymous';

export const getCustomerAuthState = async (): Promise<CustomerAuthState> => {
  const cookieStore = await cookies();
  const hasAccessToken = !!cookieStore.get(
    CookiesConstants.CUSTOMER_ACCESS_TOKEN,
  )?.value;
  const hasActiveSession = isSessionActive(
    cookieStore.get(CookiesConstants.CUSTOMER_SESSION)?.value,
  );

  if (hasAccessToken) return 'valid';
  if (hasActiveSession) return 'maybe-stale';
  return 'anonymous';
};

/**
 * Server-side "is this customer logged in" check, shared by every
 * storefront/customer Server Component that needs to gate UI (product
 * reviews, cart/favorite actions) on auth state. Treats 'maybe-stale' as
 * authenticated: gating an action wrongly sends a still-logged-in customer
 * to the login page, whereas letting the action through and relying on the
 * normal 401-refresh flow is self-correcting either way.
 */
export const isCustomerAuthenticated = async (): Promise<boolean> => {
  const state = await getCustomerAuthState();
  return state !== 'anonymous';
};
