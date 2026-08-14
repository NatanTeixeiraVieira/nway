import { api, FetcherResponse } from '@/services/api';
import { Pagination } from '@/types/pagination';
import {
  FindProductReviewsParams,
  MyReviewStatus,
  ProductReviewListItem,
  ProductReviewMutationResult,
} from '../_types/product-review';

export const productReviewService = {
  list: async (
    productId: string,
    params: FindProductReviewsParams,
  ): Promise<FetcherResponse<Pagination<ProductReviewListItem>>> => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));
    searchParams.set('sortBy', params.sortBy);

    return api.get<Pagination<ProductReviewListItem>>(
      `/v1/product-review/product/${productId}?${searchParams}`,
      { disableRefresh: true },
    );
  },

  myStatus: async (
    productId: string,
  ): Promise<FetcherResponse<MyReviewStatus>> => {
    return api.get<MyReviewStatus>(
      `/v1/product-review/product/${productId}/me`,
      { authContext: 'customer' },
    );
  },

  create: async (
    productId: string,
    rating: number,
  ): Promise<FetcherResponse<ProductReviewMutationResult>> => {
    return api.post<ProductReviewMutationResult>(
      `/v1/product-review/product/${productId}`,
      { rating },
      { authContext: 'customer' },
    );
  },

  update: async (
    id: string,
    rating: number,
  ): Promise<FetcherResponse<ProductReviewMutationResult>> => {
    return api.put<ProductReviewMutationResult>(
      `/v1/product-review/${id}`,
      { rating },
      { authContext: 'customer' },
    );
  },

  remove: async (id: string): Promise<FetcherResponse<void>> => {
    return api.delete<void>(`/v1/product-review/${id}`, {
      authContext: 'customer',
    });
  },
};
