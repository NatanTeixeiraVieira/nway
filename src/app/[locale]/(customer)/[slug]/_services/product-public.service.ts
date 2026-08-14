import { api, FetcherResponse } from '@/services/api';
import { Pagination } from '@/types/pagination';
import { ProductDetail } from '../product/[productId]/_types/product-detail';
import {
  PriceRange,
  ProductPublicItem,
  SearchProductsParams,
} from '../_types/product-public';

export const productPublicService = {
  search: async (
    establishmentId: string,
    params: SearchProductsParams,
  ): Promise<FetcherResponse<Pagination<ProductPublicItem>>> => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));
    if (params.search) searchParams.set('search', params.search);
    if (params.categoryId) searchParams.set('categoryId', params.categoryId);
    if (params.minPrice != null) {
      searchParams.set('minPrice', String(params.minPrice));
    }
    if (params.maxPrice != null) {
      searchParams.set('maxPrice', String(params.maxPrice));
    }
    if (params.sortBy) searchParams.set('sortBy', params.sortBy);

    const response = await api.get<Pagination<ProductPublicItem>>(
      `/v1/product/establishment/${establishmentId}/search?${searchParams}`,
      { disableRefresh: true },
    );

    return response;
  },

  priceRange: async (
    establishmentId: string,
  ): Promise<FetcherResponse<PriceRange>> => {
    const response = await api.get<PriceRange>(
      `/v1/product/establishment/${establishmentId}/price-range`,
      { disableRefresh: true },
    );

    return response;
  },

  findById: async (
    establishmentId: string,
    productId: string,
  ): Promise<FetcherResponse<ProductDetail>> => {
    const response = await api.get<ProductDetail>(
      `/v1/product/establishment/${establishmentId}/${productId}`,
      { disableRefresh: true },
    );

    return response;
  },
};
