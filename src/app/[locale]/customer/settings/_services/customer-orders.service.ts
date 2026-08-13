import { api, FetcherResponse } from '@/services/api';
import {
  FindCustomerOrdersPaginated,
  FindCustomerOrdersParams,
} from '../_types/customer-order';

export const customerOrdersService = {
  findAllPaginated: async (
    params: FindCustomerOrdersParams,
  ): Promise<FetcherResponse<FindCustomerOrdersPaginated>> => {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));
    searchParams.set('isFinal', String(params.isFinal));

    return api.get<FindCustomerOrdersPaginated>(
      `/v1/customer/orders?${searchParams.toString()}`,
      { authContext: 'customer' },
    );
  },

  cancel: (orderId: string, reason: string): Promise<FetcherResponse<void>> =>
    api.put<void>(
      `/v1/customer/orders/${orderId}/cancel`,
      { reason },
      { authContext: 'customer' },
    ),
};
