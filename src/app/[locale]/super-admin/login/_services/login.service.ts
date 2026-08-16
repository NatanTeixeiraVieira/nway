import { api, FetcherResponse } from '@/services/api';
import { LoginRequest } from '../_types/login';

export const superAdminLoginService = {
  login: async ({
    email,
    password,
  }: LoginRequest): Promise<FetcherResponse<void>> => {
    const response = await api.post<void>(
      '/v1/super-admin/login',
      {
        email,
        password,
      },
      { disableRefresh: true, authContext: 'super-admin' },
    );

    return response;
  },
};
