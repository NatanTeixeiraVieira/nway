import { FetcherResponse, api } from '@/services/api';
import { PaginationParams } from '@/types/pagination';
import {
  CreateUserRequest,
  CreateUsersResponse,
  FindUsersPaginated,
  UpdateUserRequest,
} from '../_types/users';

export const usersService = {
  async findAllPaginated(
    params?: PaginationParams,
  ): Promise<FetcherResponse<FindUsersPaginated>> {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

    const query = searchParams.toString();
    const url = query ? `/v1/collaborator?${query}` : '/v1/collaborator';

    const response = await api.get<FindUsersPaginated>(url);

    return response;
  },

  create: async (
    data: CreateUserRequest,
  ): Promise<FetcherResponse<CreateUsersResponse>> => {
    return await api.post<CreateUsersResponse>('/v1/collaborator', data);
  },

  async update({
    id,
    ...body
  }: UpdateUserRequest): Promise<FetcherResponse<void>> {
    return await api.put<void>(`/v1/collaborator/${id}`, body);
  },

  async delete(id: string): Promise<FetcherResponse<void>> {
    return await api.delete<void>(`/v1/collaborator/${id}`);
  },
};
