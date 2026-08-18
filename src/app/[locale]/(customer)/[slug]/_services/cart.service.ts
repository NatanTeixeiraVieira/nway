import { api, FetcherResponse } from '@/services/api';
import {
  AddCartItemRequest,
  Cart,
  SetCartItemAnswersRequest,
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
    cartItemId: string,
    data: UpdateCartItemQuantityRequest,
  ): Promise<FetcherResponse<void>> => {
    return api.patch<void>(
      `/v1/customer/cart/items/${cartItemId}/quantity`,
      data,
      { authContext: 'customer' },
    );
  },

  removeItem: async (cartItemId: string): Promise<FetcherResponse<void>> => {
    return api.delete<void>(`/v1/customer/cart/items/${cartItemId}`, {
      authContext: 'customer',
    });
  },

  setItemAnswers: async (
    cartItemId: string,
    data: SetCartItemAnswersRequest,
  ): Promise<FetcherResponse<void>> => {
    return api.put<void>(
      `/v1/customer/cart/items/${cartItemId}/custom-field-answers`,
      data,
      { authContext: 'customer' },
    );
  },
};
