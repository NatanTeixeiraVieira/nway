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
  }): Promise<FetcherResponse<FindProductsPaginated>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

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
  ): Promise<FetcherResponse<CreateProductResponse>> {
    const formData = new FormData();
    formData.append('dto', JSON.stringify(data.dto));
    data.images.forEach((file) => formData.append('images', file));

    return await api.put<CreateProductResponse>(
      `/v1/product/${data.id}`,
      formData,
    );
  },

  async toggleStatus(id: string): Promise<any> {
    // const product = mockProducts.find((p) => p.id === id);
    // if (!product) throw new Error('Product not found');
    // product.active = !product.active;
    // return product;
  },
};
