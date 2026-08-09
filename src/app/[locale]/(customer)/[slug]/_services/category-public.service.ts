import { api, FetcherResponse } from '@/services/api';
import { FindPublicCategories } from '../_types/category-public';

export const categoryPublicService = {
  findByEstablishmentId: async (
    establishmentId: string,
  ): Promise<FetcherResponse<FindPublicCategories>> => {
    const response = await api.get<FindPublicCategories>(
      `/v1/category/establishment/${establishmentId}`,
      { disableRefresh: true },
    );

    return response;
  },
};
