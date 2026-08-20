export type EstablishmentTheme = {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textPrimaryColor: string;
  textSecondaryColor: string;
  fontName: string;
  baseFontSize: number;
};

export type EstablishmentPublic = {
  id: string;
  name: string;
  description: string | null;
  logoImagePath: string | null;
  faviconImagePath: string | null;
  showRelatedProducts: boolean | null;
  theme: EstablishmentTheme | null;
  isOpenNow: boolean;
  nextBoundaryType: 'opens' | 'closes' | null;
  nextBoundaryTime: string | null;
  nextBoundaryWeekdayName: string | null;
};

export type PublishedPage = {
  menuLabel: string;
  slug: string;
};

export type FindPublishedPages = {
  items: PublishedPage[];
};

export type PublishedPageContent = {
  id: string;
  title: string;
  menuLabel: string;
  menuPosition: number;
  templateCode: string | null;
  content: Record<string, unknown>;
};
