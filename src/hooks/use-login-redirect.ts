'use client';

import { useSearchParams } from 'next/navigation';

const isSafeRedirectPath = (path: string | null): path is string =>
  !!path && path.startsWith('/') && !path.startsWith('//');

export const useLoginRedirect = (defaultPath: string) => {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');

  return isSafeRedirectPath(redirectTo) ? redirectTo : defaultPath;
};
