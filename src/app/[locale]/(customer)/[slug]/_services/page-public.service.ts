import { api, FetcherResponse } from '@/services/api';
import {
  FindPublishedPages,
  PublishedPageContent,
} from '../_types/customer-storefront';

export const pagePublicService = {
  findPublishedPages: async (
    establishmentId: string,
  ): Promise<FetcherResponse<FindPublishedPages>> => {
    const response = await api.get<FindPublishedPages>(
      `/v1/page/establishment/${establishmentId}/published`,
      { disableRefresh: true },
    );

    return response;
  },

  findPublishedPageBySlug: async (
    establishmentId: string,
    pageSlug: string,
  ): Promise<FetcherResponse<PublishedPageContent>> => {
    const response = await api.get<PublishedPageContent>(
      `/v1/page/establishment/${establishmentId}/published/${pageSlug}`,
      { disableRefresh: true },
    );

    return response;
  },
};
