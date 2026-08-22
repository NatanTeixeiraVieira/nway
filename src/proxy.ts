import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { StepsList } from './app/[locale]/establishment/register/_constants/steps';
import { currentStepKey } from './app/[locale]/establishment/register/_utils/get-current-step';
import { CookiesConstants } from './constants/cookies';
import {
  customerRedirectWhenAuthenticated,
  customerRedirectWhenNotAuthenticated,
  establishmentRedirectWhenAuthenticated,
  establishmentRedirectWhenNotAuthenticated,
  superAdminRedirectWhenAuthenticated,
  superAdminRedirectWhenNotAuthenticated,
} from './constants/redirects';
import { routing } from './i18n/routing';
import { pathnameKey } from './utils/navigation';
import { isSessionActive } from './utils/session-cookie';

type RouteConfig = {
  path: string;
  redirectTo?: string;
  includes?: boolean;
};

const publicRoutes: RouteConfig[] = [
  {
    path: '/establishment/register',
    redirectTo: establishmentRedirectWhenAuthenticated,
    includes: true,
  },
  {
    path: '/establishment/login',
    redirectTo: establishmentRedirectWhenAuthenticated,
    includes: true,
  },
  {
    // Forgot/reset password: reachable without an established session (the
    // user may be locked out of their account entirely). No redirectTo — an
    // authenticated visitor can still choose to reset their password.
    path: '/establishment/forgot-password',
    includes: true,
  },
  {
    path: '/establishment/reset-password',
    includes: true,
  },
  {
    // RF031 reactivation-confirmation link: the establishment admin is
    // locked out (deactivated/reactivation_pending), so this must be
    // reachable without an established session. No redirectTo — an
    // authenticated visitor just sees the page's own error state.
    path: '/establishment/reactivate',
    includes: true,
  },
  {
    path: '/customer/register',
    redirectTo: customerRedirectWhenAuthenticated,
    includes: true,
  },
  {
    path: '/customer/login',
    redirectTo: customerRedirectWhenAuthenticated,
    includes: true,
  },
  {
    path: '/customer/forgot-password',
    includes: true,
  },
  {
    path: '/customer/reset-password',
    includes: true,
  },
  {
    path: '/customer/establishments',
    includes: true,
  },
  {
    path: '/super-admin/login',
    redirectTo: superAdminRedirectWhenAuthenticated,
    includes: true,
  },
];

// Segment-wise, not substring: `path.includes('/establishment')` also matched
// a storefront whose slug merely starts with the word, sending its public page
// to the admin login.
const hasSegment = (pathname: string, segment: string): boolean =>
  pathname.split('/').filter(Boolean).includes(segment);

const buildLoginRedirectResponse = (request: NextRequest, loginPath: string) => {
  const redirectUrl = request.nextUrl.clone();
  const currentPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;

  redirectUrl.pathname = loginPath;
  redirectUrl.search = '';

  if (currentPath !== loginPath) {
    redirectUrl.searchParams.set('redirectTo', currentPath);
  }

  return NextResponse.redirect(redirectUrl);
};

export function proxy(request: NextRequest) {
  const response = createMiddleware(routing)(request);

  const authResponse =
    establishmentAuth(request) ?? customerAuth(request) ?? superAdminAuth(request);

  if (authResponse) {
    return authResponse;
  }

  const { pathname } = request.nextUrl;

  response.headers.set(pathnameKey, pathname);

  const currentStep = StepsList.find(({ path }) => pathname.endsWith(path));

  if (currentStep) {
    response.headers.set(currentStepKey, currentStep.name);
  }

  return response;
}

const establishmentAuth = (request: NextRequest) => {
  const path = request.nextUrl.pathname;

  if (!hasSegment(path, 'establishment')) {
    return null;
  }

  const publicRoute = publicRoutes.find((route) => {
    if (route.includes) {
      return path.includes(route.path);
    }

    return path === route.path;
  });
  const establishmentAccessToken = request.cookies.get(
    CookiesConstants.ESTABLISHMENT_ACCESS_TOKEN,
  )?.value;
  const establishmentSession = isSessionActive(
    request.cookies.get(CookiesConstants.ESTABLISHMENT_SESSION)?.value,
  );

  if ((!establishmentAccessToken || !establishmentSession) && publicRoute) {
    return null;
  }

  if (!establishmentAccessToken && !establishmentSession && !publicRoute) {
    return buildLoginRedirectResponse(
      request,
      establishmentRedirectWhenNotAuthenticated,
    );
  }

  if (
    (establishmentAccessToken || establishmentSession) &&
    publicRoute &&
    publicRoute.redirectTo
  ) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = publicRoute.redirectTo;

    return NextResponse.redirect(redirectUrl);
  }

  if (establishmentAccessToken && !publicRoute) {
    return null;
  }

  return null;
};

const superAdminAuth = (request: NextRequest) => {
  const path = request.nextUrl.pathname;

  if (!hasSegment(path, 'super-admin')) {
    return null;
  }

  const publicRoute = publicRoutes.find((route) => {
    if (route.includes) {
      return path.includes(route.path);
    }

    return path === route.path;
  });
  const superAdminAccessToken = request.cookies.get(
    CookiesConstants.SUPER_ADMIN_ACCESS_TOKEN,
  )?.value;
  const superAdminSession = isSessionActive(
    request.cookies.get(CookiesConstants.SUPER_ADMIN_SESSION)?.value,
  );

  if ((!superAdminAccessToken || !superAdminSession) && publicRoute) {
    return null;
  }

  if (!superAdminAccessToken && !superAdminSession && !publicRoute) {
    return buildLoginRedirectResponse(
      request,
      superAdminRedirectWhenNotAuthenticated,
    );
  }

  if (
    (superAdminAccessToken || superAdminSession) &&
    publicRoute &&
    publicRoute.redirectTo
  ) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = publicRoute.redirectTo;

    return NextResponse.redirect(redirectUrl);
  }

  return null;
};

const PROTECTED_CUSTOMER_SEGMENTS = ['settings', 'cart', 'favorites'];

const customerAuth = (request: NextRequest) => {
  const { pathname } = request.nextUrl;

  const customerAccessToken = request.cookies.get(
    CookiesConstants.CUSTOMER_ACCESS_TOKEN,
  )?.value;
  const customerSession = isSessionActive(
    request.cookies.get(CookiesConstants.CUSTOMER_SESSION)?.value,
  );
  const isAuthenticated = !!(customerAccessToken || customerSession);

  const publicRoute = publicRoutes.find((route) => {
    if (!route.path.startsWith('/customer')) {
      return false;
    }

    if (route.includes) {
      return pathname.includes(route.path);
    }

    return pathname === route.path;
  });

  if (isAuthenticated && publicRoute?.redirectTo) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = publicRoute.redirectTo;

    return NextResponse.redirect(redirectUrl);
  }

  // These segments are only protected inside the customer area
  // (/{locale}/customer/<segment>). Matching them anywhere in the path would
  // also capture unrelated routes that happen to reuse the name, such as the
  // establishment admin's own /establishment/admin/settings.
  const segments = pathname.split('/').filter(Boolean);
  const customerIndex = segments.indexOf('customer');
  const isProtectedCustomerRoute =
    customerIndex !== -1 &&
    customerIndex <= 1 &&
    PROTECTED_CUSTOMER_SEGMENTS.includes(segments[customerIndex + 1]);

  if (!isProtectedCustomerRoute) {
    return null;
  }

  if (isAuthenticated) {
    return null;
  }

  return buildLoginRedirectResponse(
    request,
    customerRedirectWhenNotAuthenticated,
  );
};

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
