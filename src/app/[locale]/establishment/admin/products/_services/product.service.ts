import { AppError } from '@/errors/app-error';
import { api, FetcherResponse } from '@/services/api';
import {
  CreateProductRequest,
  CreateProductResponse,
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

  async getById(id: string): Promise<any | null> {
    // return mockProducts.find((p) => p.id === id) || null;
  },

  create: async (
    data: CreateProductRequest,
  ): Promise<FetcherResponse<CreateProductResponse>> => {
    console.log('🚀 ~ data:', data);
    const formData = new FormData();
    console.log(JSON.stringify(data.dto));
    formData.append('dto', JSON.stringify(data.dto));
    data.images.forEach((file) => formData.append('images', file));
    console.log('🚀 ~ formData:', formData);

    return await api.post<CreateProductResponse>('/v1/product', formData);
  },

  async update(
    data: UpdateProductRequest,
  ): Promise<FetcherResponse<CreateProductResponse>> {
    const formData = new FormData();

    // Adicionar o DTO como JSON string
    formData.append('dto', JSON.stringify(data.dto));

    // Adicionar os arquivos de imagem
    data.images.forEach((file) => {
      formData.append('images', file);
    });

    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '';
    let res = await fetch(`${baseUrl}/v1/product/${data.id}`, {
      method: 'PUT',
      body: formData,
      credentials: 'include',
      // Não definir Content-Type, deixar o browser definir com boundary
    });

    // Tratar refresh token se necessário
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
