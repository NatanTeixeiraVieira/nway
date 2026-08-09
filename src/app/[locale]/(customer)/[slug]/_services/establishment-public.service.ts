import { api, FetcherResponse } from '@/services/api';
import { EstablishmentPublic } from '../_types/customer-storefront';

export const establishmentPublicService = {
  findBySlug: async (
    slug: string,
  ): Promise<FetcherResponse<EstablishmentPublic>> => {
    const response = await api.get<EstablishmentPublic>(
      `/v1/establishment/by-slug/${slug}`,
      { disableRefresh: true },
    );

    return response;
  },
};
