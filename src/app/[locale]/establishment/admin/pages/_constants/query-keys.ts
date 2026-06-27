export const PagesQueryKeys = {
  findAllEstablishmentPages: () => ['establishment-pages'],
  findPageById: (id: string) => ['establishment-page', id],
} as const;
