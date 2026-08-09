import { api, FetcherResponse } from '@/services/api';
import { Pagination } from '@/types/pagination';
import { EstablishmentSearchItem, SearchEstablishmentsParams } from '../_types/establishment-search';

export const establishmentSearchService = {
  search: async (
    params: SearchEstablishmentsParams,
  ): Promise<FetcherResponse<Pagination<EstablishmentSearchItem>>> => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));
    if (params.search) searchParams.set('search', params.search);
    if (params.stateId) searchParams.set('stateId', params.stateId);
    if (params.cityId) searchParams.set('cityId', params.cityId);

    const response = await api.get<Pagination<EstablishmentSearchItem>>(
      `/v1/establishment/search?${searchParams}`,
    );

    return response;
  },
};
