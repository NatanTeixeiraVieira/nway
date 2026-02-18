import { api, FetcherResponse } from '@/services/api';
import { LoginRequest } from '../_types/login';

export const loginService = {
  login: async ({
    email,
    password,
  }: LoginRequest): Promise<FetcherResponse<void>> => {
    const response = await api.post<void>(
      '/v1/collaborator/login',
      {
        email,
        password,
      },
      { disableRefresh: true },
    );

    return response;
  },
};
