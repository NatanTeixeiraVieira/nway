import { api, FetcherResponse } from '@/services/api';
import {
  CustomerAddress,
  FindCustomerAddresses,
  UpsertCustomerAddressRequest,
} from '../_types/customer-address';

export const customerAddressService = {
  findAll: async (): Promise<FetcherResponse<FindCustomerAddresses>> => {
    return api.get<FindCustomerAddresses>('/v1/customer/addresses', {
      authContext: 'customer',
    });
  },

  create: async (
    data: UpsertCustomerAddressRequest,
  ): Promise<FetcherResponse<CustomerAddress>> => {
    return api.post<CustomerAddress>('/v1/customer/addresses', data, {
      authContext: 'customer',
    });
  },

  update: async (
    id: string,
    data: UpsertCustomerAddressRequest,
  ): Promise<FetcherResponse<CustomerAddress>> => {
    return api.put<CustomerAddress>(`/v1/customer/addresses/${id}`, data, {
      authContext: 'customer',
    });
  },

  remove: async (id: string): Promise<FetcherResponse<void>> => {
    return api.delete<void>(`/v1/customer/addresses/${id}`, {
      authContext: 'customer',
    });
  },

  setDefault: async (id: string): Promise<FetcherResponse<void>> => {
    return api.patch<void>(`/v1/customer/addresses/${id}/default`, undefined, {
      authContext: 'customer',
    });
  },
};
