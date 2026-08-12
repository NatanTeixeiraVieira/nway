import { api, FetcherResponse } from '@/services/api';
import { CreateOrderRequest, CreateOrderResponse } from '../_types/order';

export const orderService = {
  create: async (
    data: CreateOrderRequest,
  ): Promise<FetcherResponse<CreateOrderResponse>> => {
    return api.post<CreateOrderResponse>('/v1/customer/orders', data, {
      authContext: 'customer',
    });
  },
};
