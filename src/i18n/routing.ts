import { defineRouting } from 'next-intl/routing';

export const locales = ['br'] as const;

export const routing = defineRouting({
  locales,

  defaultLocale: 'br',
});
