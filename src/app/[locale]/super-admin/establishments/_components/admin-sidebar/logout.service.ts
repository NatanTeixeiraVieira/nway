import { api, FetcherResponse } from '@/services/api';

export const superAdminLogoutService = {
  logout: async (): Promise<FetcherResponse<void>> => {
    return await api.post<void>('/v1/super-admin/logout', undefined, {
      authContext: 'super-admin',
      disableRefresh: true,
    });
  },
};
