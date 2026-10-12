export const LandingSections = {
  features: 'recursos',
  howItWorks: 'como-funciona',
  customers: 'para-clientes',
} as const;

export const LandingNavItems = [
  { key: 'features', href: `#${LandingSections.features}` },
  { key: 'howItWorks', href: `#${LandingSections.howItWorks}` },
  { key: 'customers', href: `#${LandingSections.customers}` },
] as const;
