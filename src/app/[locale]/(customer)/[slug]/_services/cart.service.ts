import { api, FetcherResponse } from '@/services/api';
import {
  AddCartItemRequest,
  Cart,
  UpdateCartItemQuantityRequest,
} from '../_types/cart';

export const cartService = {
  getCart: async (options?: {
    disableRefresh?: boolean;
  }): Promise<FetcherResponse<Cart>> => {
    return api.get<Cart>('/v1/customer/cart', {
      authContext: 'customer',
      disableRefresh: options?.disableRefresh,
    });
  },

  addItem: async (
    data: AddCartItemRequest,
  ): Promise<FetcherResponse<void>> => {
    return api.post<void>('/v1/customer/cart/items', data, {
      authContext: 'customer',
    });
  },

  updateQuantity: async (
    productId: string,
    data: UpdateCartItemQuantityRequest,
  ): Promise<FetcherResponse<void>> => {
    return api.patch<void>(
      `/v1/customer/cart/items/${productId}/quantity`,
      data,
      { authContext: 'customer' },
    );
  },

  removeItem: async (productId: string): Promise<FetcherResponse<void>> => {
    return api.delete<void>(`/v1/customer/cart/items/${productId}`, {
      authContext: 'customer',
    });
  },
};
