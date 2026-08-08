import { FetcherResponse, api } from '@/services/api';
import {
  CreateCustomerRequest,
  CreateCustomerResponse,
} from '../_types/customer-register';

export const customerService = {
  create: async (
    data: CreateCustomerRequest,
  ): Promise<FetcherResponse<CreateCustomerResponse>> => {
    const response = await api.post<CreateCustomerResponse>(
      '/v1/customer',
      data,
    );

    return response;
  },
};
