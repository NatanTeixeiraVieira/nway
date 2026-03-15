import { AppError } from '@/errors/app-error';
import { api, FetcherResponse } from '@/services/api';
import {
  CreateProductRequest,
  CreateProductResponse,
  UpdateProductRequest,
} from '../_types/product';

// Mock data for categories
const mockCategories = [
  { id: '1', name: 'Eletrônicos', order: 1 },
  { id: '2', name: 'Roupas', order: 2 },
  { id: '3', name: 'Casa e Jardim', order: 3 },
  { id: '4', name: 'Esportes', order: 4 },
];

// Mock data for products
let mockProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    description: 'Smartphone Apple com câmera profissional',
    price: 8999.99,
    images: ['/placeholder.svg', '/placeholder.svg'],
    active: true,
    categories: ['1'],
    order: 1,
    promotion: {
      active: true,
      type: 'percentage',
      discount: 10,
      promotionalPrice: 8099.99,
      showOldPrice: true,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Camiseta Básica',
    description: 'Camiseta 100% algodão',
    price: 49.99,
    images: ['/placeholder.svg'],
    active: true,
    categories: ['2'],
    order: 1,
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Mesa de Jantar',
    description: 'Mesa de madeira para 6 pessoas',
    price: 1299.99,
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    active: false,
    categories: ['3'],
    order: 1,
    createdAt: new Date(),
  },
];

export const productService = {
  async getAll(page = 1, limit = 10): Promise<any> {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = mockProducts.slice(startIndex, endIndex);

    return {
      items,
      meta: {
        total: mockProducts.length,
        page,
        limit,
        totalPages: Math.ceil(mockProducts.length / limit),
      },
    };
  },

  async getById(id: string): Promise<any | null> {
    return mockProducts.find((p) => p.id === id) || null;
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

  async delete(id: string): Promise<void> {
    mockProducts = mockProducts.filter((p) => p.id !== id);
  },

  async toggleStatus(id: string): Promise<any> {
    const product = mockProducts.find((p) => p.id === id);
    if (!product) throw new Error('Product not found');

    product.active = !product.active;
    return product;
  },

  getCategories() {
    return mockCategories;
  },
};
