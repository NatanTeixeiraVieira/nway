import { api, FetcherResponse } from '@/services/api';
import {
  CreateProductRequest,
  CreateProductResponse,
  FindProductById,
  FindProductsPaginated,
  UpdateProductRequest,
} from '../_types/product';

export const productService = {
  async findAllPaginated(params?: {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: string;
    active?: boolean;
  }): Promise<FetcherResponse<FindProductsPaginated>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.search) searchParams.set('search', params.search);
    if (params?.categoryId) searchParams.set('categoryId', params.categoryId);
    if (params?.active !== undefined) {
      searchParams.set('active', String(params.active));
    }

    const query = searchParams.toString();
    const url = query ? `/v1/product?${query}` : '/v1/product';

    const response = await api.get<FindProductsPaginated>(url);

    return response;
  },

  async findById(id: string): Promise<FetcherResponse<FindProductById>> {
    const response = await api.get<FindProductById>(`/v1/product/${id}`);

    return response;
  },

  create: async (
    data: CreateProductRequest,
  ): Promise<FetcherResponse<CreateProductResponse>> => {
    const formData = new FormData();
    formData.append('dto', JSON.stringify(data.dto));
    data.images.forEach((file) => formData.append('images', file));

    return await api.post<CreateProductResponse>('/v1/product', formData);
  },

  async update(
    data: UpdateProductRequest,
    headers?: Record<string, string>,
  ): Promise<FetcherResponse<void>> {
    const formData = new FormData();
    formData.append('dto', JSON.stringify(data.dto));
    data.images.forEach((file) => formData.append('images', file));

    return await api.put<void>(`/v1/product/${data.id}`, formData, {
      headers,
    });
  },

  async toggleStatus(id: string): Promise<any> {
    // const product = mockProducts.find((p) => p.id === id);
    // if (!product) throw new Error('Product not found');
    // product.active = !product.active;
    // return product;
  },
};
