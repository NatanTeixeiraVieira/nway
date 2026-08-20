export const CookiesConstants = {
  ESTABLISHMENT_ACCESS_TOKEN: 'establishment_access_token',
  ESTABLISHMENT_REFRESH_TOKEN: 'establishment_refresh_token',
  ESTABLISHMENT_SESSION: 'establishment_session',
  ESTABLISHMENT_ACCESS_TOKEN_PATH: '/',
  ESTABLISHMENT_REFRESH_TOKEN_PATH: '/api/v1/collaborator/refresh',
  ESTABLISHMENT_SESSION_PATH: '/',

  CUSTOMER_ACCESS_TOKEN: 'customer_access_token',
  CUSTOMER_REFRESH_TOKEN: 'customer_refresh_token',
  CUSTOMER_SESSION: 'customer_session',

  SUPER_ADMIN_ACCESS_TOKEN: 'super_admin_access_token',
  SUPER_ADMIN_REFRESH_TOKEN: 'super_admin_refresh_token',
  SUPER_ADMIN_SESSION: 'super_admin_session',

  /**
   * Records that the user has seen the cookie notice. Written client-side, so
   * it is deliberately not httpOnly. It stores no personal data — only the
   * literal string `acknowledged` and the date it was acknowledged.
   */
  COOKIE_CONSENT: 'cookie_consent',
  COOKIE_CONSENT_PATH: '/',
  COOKIE_CONSENT_MAX_AGE: 60 * 60 * 24 * 365,
} as const;
