import { FetcherResponse, api } from '@/services/api';
import { PaginationParams } from '@/types/pagination';
import {
  CreateRoleRequest,
  CreateRolesResponse,
  FindRolesPaginated,
  UpdateRoleRequest,
} from '../_types/roles';

export const rolesService = {
  async findAllPaginated(
    params?: PaginationParams,
  ): Promise<FetcherResponse<FindRolesPaginated>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

    const query = searchParams.toString();
    const url = query ? `/v1/role?${query}` : '/v1/role';

    const response = await api.get<FindRolesPaginated>(url);

    return response;
  },

  create: async (
    data: CreateRoleRequest,
  ): Promise<FetcherResponse<CreateRolesResponse>> => {
    return await api.post<CreateRolesResponse>('/v1/role', data);
  },

  async update(
    { id, ...body }: UpdateRoleRequest,
    headers?: Record<string, string>,
  ): Promise<FetcherResponse<void>> {
    return await api.put<void>(`/v1/role/${id}`, body, { headers });
  },

  async delete(id: string): Promise<FetcherResponse<void>> {
    return await api.delete<void>(`/v1/role/${id}`);
  },
};
