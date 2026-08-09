import { SearchEstablishmentsParams } from '../_types/establishment-search';

export const EstablishmentSearchQueryKeys = {
  search: (params: SearchEstablishmentsParams) =>
    ['establishments-search', params] as const,
};
