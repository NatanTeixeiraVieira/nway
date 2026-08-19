export type EstablishmentSearchItem = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logoImagePath: string | null;
  isOpenNow: boolean;
  city: { id: string; name: string };
  state: { id: string; name: string; uf: string };
  openingHours: { weekdayId: string; startTime: string; endTime: string }[];
};

export type SearchEstablishmentsParams = {
  page: number;
  limit: number;
  search?: string;
  stateId?: string;
  cityId?: string;
};
