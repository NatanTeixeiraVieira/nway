import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const storageBaseUrl = process.env.NEXT_PUBLIC_STORAGE_BASE_URL;
const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

// CSP matches a source with a path *exactly* unless that path ends in `/`.
// Both of these env vars carry a path (`.../api`, `.../object/public`), so
// using them verbatim would allow only those exact URLs and block every real
// request. Only the origin is meaningful here.
const toOrigin = (url: string | undefined): string => {
  if (!url) return '';

  try {
    return new URL(url).origin;
  } catch {
    return '';
  }
};

const storageOrigin = toOrigin(storageBaseUrl);
const apiOrigin = toOrigin(apiBaseUrl);
const postalCodeApiOrigin = 'https://cep.awesomeapi.com.br';
const grapesJsOrigin = 'https://app.grapesjs.com';

// The GrapesJS editor and the published-page renderer both evaluate content
// the establishment authored, which is why 'unsafe-eval'/'unsafe-inline' are
// still needed for scripts and styles. The value of the policy here is the
// rest: locking down where data can be sent and what may frame the app.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.jsdelivr.net https://vlibras.gov.br",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
  "font-src 'self' data: https://fonts.gstatic.com https://vlibras.gov.br https://cdn.jsdelivr.net",
  `img-src 'self' data: blob: ${storageOrigin} https://vlibras.gov.br https://cdn.jsdelivr.net`.trim(),
  `connect-src 'self' ${apiOrigin} ${storageOrigin} ${postalCodeApiOrigin} ${grapesJsOrigin} https://cdn.jsdelivr.net https://vlibras.gov.br`
    .replace(/\s+/g, ' ')
    .trim(),
  "frame-src 'self' https://vlibras.gov.br https://cdn.jsdelivr.net",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(self)',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Guarded so a missing env var yields no remote pattern instead of
    // throwing `Invalid URL` and failing the whole build.
    remotePatterns: storageBaseUrl ? [new URL(`${storageBaseUrl}/**`)] : [],
  },
  async headers() {
    // Next's dev server HMR websocket doesn't match this CSP's connect-src,
    // and the strict policy only matters for what actually ships — so it's
    // scoped to production builds.
    if (process.env.NODE_ENV !== 'production') return [];

    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
