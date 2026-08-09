export type EstablishmentPublic = {
  id: string;
  name: string;
  logoImagePath: string | null;
  isOpenNow: boolean;
  nextBoundaryType: 'opens' | 'closes' | null;
  nextBoundaryTime: string | null;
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
