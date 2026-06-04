import { api, FetcherResponse } from '@/services/api';
import {
  CreatePageRequest,
  CreatePageResponse,
  FindAllPages,
} from '../_types/page';

export const pageService = {
  async create(
    dto: CreatePageRequest,
  ): Promise<FetcherResponse<CreatePageResponse>> {
    console.log('🚀 ~ dto:', dto);
    const response = await api.post<CreatePageResponse>('/v1/page', dto);

    return response;
  },

  async findAllEstablishmentPages(): Promise<FetcherResponse<FindAllPages>> {
    const response = await api.get<FindAllPages>('/v1/page');

    return response;
  },
};
