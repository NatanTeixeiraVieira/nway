import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';
import { StepsList } from './app/[locale]/establishment/register/_constants/steps';
import { currentStepKey } from './app/[locale]/establishment/register/_utils/get-current-step';
import { routing } from './i18n/routing';
import { pathnameKey } from './utils/navigation';

export function proxy(request: NextRequest) {
  const response = createMiddleware(routing)(request);

  const { pathname } = request.nextUrl;

  response.headers.set(pathnameKey, pathname);

  const currentStep = StepsList.find(({ path }) => pathname.endsWith(path));

  if (currentStep) {
    response.headers.set(currentStepKey, currentStep?.name);
  }

  return response;
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
