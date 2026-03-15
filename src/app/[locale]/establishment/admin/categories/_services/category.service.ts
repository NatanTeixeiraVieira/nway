import { api, FetcherResponse } from '@/services/api';
import {
  Category,
  CreateCategoryRequest,
  FindCategoriesPaginated,
  UpdateCategoryOrderRequest,
  UpdateCategoryRequest,
} from '../_types/category';

export const categoryService = {
  findAllPaginated: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<FetcherResponse<FindCategoriesPaginated>> => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

    const query = searchParams.toString();
    const url = query ? `/v1/category?${query}` : '/v1/category';

    const response = await api.get<FindCategoriesPaginated>(url);

    return response;
  },

  getById: async (id: string): Promise<FetcherResponse<Category>> => {
    const response = await api.get<Category>(`/v1/category/${id}`);

    return response;
  },

  create: async (
    data: CreateCategoryRequest,
  ): Promise<FetcherResponse<Category>> => {
    const response = await api.post<Category>('/v1/category', data);

    return response;
  },

  update: async (
    data: UpdateCategoryRequest,
  ): Promise<FetcherResponse<Category>> => {
    const response = await api.put<Category>(`/v1/category/${data.id}`, {
      name: data.name,
    });

    return response;
  },

  delete: async (id: string): Promise<FetcherResponse<void>> => {
    const response = await api.delete<void>(`/v1/category/${id}`);

    return response;
  },

  updateOrder: async (
    data: UpdateCategoryOrderRequest,
  ): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>('/v1/category/reorder', data);

    return response;
  },
};
