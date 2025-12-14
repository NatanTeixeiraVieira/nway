import { headers } from 'next/headers';

export const pathnameKey = 'x-pathname';

export const getPathname = async () => {
  const headersList = await headers();
  const pathname = headersList.get(pathnameKey);
  console.log('🚀 ~ getPathname ~ pathname:', pathname);
  return pathname;
};
