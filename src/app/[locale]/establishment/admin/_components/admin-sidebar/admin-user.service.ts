import { api, FetcherResponse } from '@/services/api';
import { AdminUser } from './_types/admin-user';

export const adminUserService = {
  findMe: async (): Promise<FetcherResponse<AdminUser>> => {
    return api.get<AdminUser>('/v1/collaborator/me', {
      authContext: 'establishment',
    });
  },
};
