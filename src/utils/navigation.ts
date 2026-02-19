import { headers } from 'next/headers';

export const pathnameKey = 'x-pathname';

export const getPathname = async () => {
  const headersList = await headers();
  const pathname = headersList.get(pathnameKey);
  return pathname;
};

export const comparePathnames = (pathname: string, compare: string) => {
  return pathname.split('/').slice(1).join('/') === compare;
};
