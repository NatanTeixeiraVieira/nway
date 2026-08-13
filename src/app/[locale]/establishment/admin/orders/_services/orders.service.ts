import { api, FetcherResponse } from '@/services/api';
import {
  FindOrdersPaginated,
  FindOrdersParams,
  OrderDetail,
} from '../_types/order';

export const ordersService = {
  findAllPaginated: async (
    params: FindOrdersParams,
  ): Promise<FetcherResponse<FindOrdersPaginated>> => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));
    if (params.search) searchParams.set('search', params.search);
    if (params.statusId) searchParams.set('statusId', params.statusId);
    if (params.isFinal !== undefined) {
      searchParams.set('isFinal', String(params.isFinal));
    }
    if (params.canceled !== undefined) {
      searchParams.set('canceled', String(params.canceled));
    }

    const response = await api.get<FindOrdersPaginated>(
      `/v1/order?${searchParams.toString()}`,
    );

    return response;
  },

  findById: async (id: string): Promise<FetcherResponse<OrderDetail>> => {
    const response = await api.get<OrderDetail>(`/v1/order/${id}`);

    return response;
  },

  updateStatus: async (
    orderId: string,
    statusId: string,
  ): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(`/v1/order/${orderId}/status`, {
      statusId,
    });

    return response;
  },

  finalize: async (orderId: string): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(`/v1/order/${orderId}/finish`, {});

    return response;
  },
};
