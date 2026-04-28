import { api, FetcherResponse } from '@/services/api';
import { CreatePageRequest, CreatePageResponse } from '../_types/page';

export const pageService = {
  async create(
    dto: CreatePageRequest,
  ): Promise<FetcherResponse<CreatePageResponse>> {
    console.log('🚀 ~ dto:', dto);
    const response = await api.post<CreatePageResponse>('/v1/page', dto);

    return response;
  },
};
