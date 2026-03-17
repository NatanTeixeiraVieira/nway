import { AppError } from '@/errors/app-error';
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

    data.images.forEach((file) => {
      formData.append('images', file);
    });

    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '';
    let res = await fetch(`${baseUrl}/v1/product/${data.id}`, {
      method: 'PUT',
      body: formData,
      credentials: 'include',
    });

    if (res.status === 401) {
      const refreshResponse = await fetch(
        `${baseUrl}/v1/establishment/refresh`,
        {
          method: 'POST',
          credentials: 'include',
        },
      );

      if (!refreshResponse.ok) {
        const errorData = await refreshResponse.json();
        throw new AppError(
          errorData.statusCode,
          errorData.error,
          errorData.message,
        );
      }

      res = await fetch(`${baseUrl}/v1/product/${data.id}`, {
        method: 'PUT',
        body: formData,
        credentials: 'include',
      });
    }

    if (!res.ok) {
      const errorData = await res.json();
      throw new AppError(
        errorData.statusCode,
        errorData.error,
        errorData.message,
      );
    }

    const contentType = res.headers.get('content-type');
    const responseData =
      contentType && contentType.includes('application/json')
        ? await res.json()
        : null;

    return {
      response: res,
      data: responseData,
    };
  },

  async toggleStatus(id: string): Promise<any> {
    // const product = mockProducts.find((p) => p.id === id);
    // if (!product) throw new Error('Product not found');
    // product.active = !product.active;
    // return product;
  },
};
