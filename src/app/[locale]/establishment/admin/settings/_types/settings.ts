export type UpdateSettingsRequest = {
  name: string;
  description: string | null;
  slug: string;
};

export type EstablishmentSettings = {
  id: string;
  name: string;
  description: string | null;
  slug: string;
};
