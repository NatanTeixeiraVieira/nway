import { api, FetcherResponse } from '@/services/api';
import { PaginationParams } from '@/types/pagination';
import {
  CreateStatusRequest,
  FindStatusesPaginated,
  Status,
  UpdateStatusRequest,
} from '../_types/order';

export const statusesService = {
  findAllPaginated: async (
    params?: PaginationParams,
  ): Promise<FetcherResponse<FindStatusesPaginated>> => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

    const query = searchParams.toString();
    const url = query ? `/v1/status?${query}` : '/v1/status';

    const response = await api.get<FindStatusesPaginated>(url);

    return response;
  },

  create: async (
    data: CreateStatusRequest,
  ): Promise<FetcherResponse<Status>> => {
    const response = await api.post<Status>('/v1/status', data);

    return response;
  },

  update: async ({
    id,
    ...data
  }: UpdateStatusRequest): Promise<FetcherResponse<Status>> => {
    const response = await api.put<Status>(`/v1/status/${id}`, data);

    return response;
  },

  delete: async (id: string): Promise<FetcherResponse<void>> => {
    const response = await api.delete<void>(`/v1/status/${id}`);

    return response;
  },
};
