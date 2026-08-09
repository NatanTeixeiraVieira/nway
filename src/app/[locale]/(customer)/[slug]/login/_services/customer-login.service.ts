import { api, FetcherResponse } from '@/services/api';
import { CustomerLoginRequest } from '../_types/customer-login';

export const customerLoginService = {
  login: async ({
    email,
    password,
  }: CustomerLoginRequest): Promise<FetcherResponse<void>> => {
    const response = await api.post<void>(
      '/v1/customer/login',
      {
        email,
        password,
      },
      { disableRefresh: true },
    );

    return response;
  },
};
