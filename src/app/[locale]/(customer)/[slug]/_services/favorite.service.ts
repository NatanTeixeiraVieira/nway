import { api, FetcherResponse } from '@/services/api';
import { Pagination } from '@/types/pagination';
import {
  FavoriteProductItem,
  FindFavoritesParams,
  ToggleFavoriteResponse,
} from '../_types/favorite';

export const favoriteService = {
  toggle: async (
    productId: string,
  ): Promise<FetcherResponse<ToggleFavoriteResponse>> => {
    return api.post<ToggleFavoriteResponse>(
      `/v1/customer/favorites/items/${productId}/toggle`,
      undefined,
      { authContext: 'customer' },
    );
  },

  findAll: async (
    params: FindFavoritesParams,
  ): Promise<FetcherResponse<Pagination<FavoriteProductItem>>> => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));

    return api.get<Pagination<FavoriteProductItem>>(
      `/v1/customer/favorites?${searchParams}`,
      { authContext: 'customer' },
    );
  },

  count: async (options?: {
    disableRefresh?: boolean;
  }): Promise<FetcherResponse<{ count: number }>> => {
    return api.get<{ count: number }>('/v1/customer/favorites/count', {
      authContext: 'customer',
      disableRefresh: options?.disableRefresh,
    });
  },
};
