import { api, FetcherResponse } from '@/services/api';
import {
  CreatePageRequest,
  CreatePageResponse,
  FindAllEstablishmentPages,
  FindPageById,
  ToggleActivePageRequest,
  UpdatePageRequest,
} from '../_types/page';

export const pageService = {
  async findAllEstablishmentPages(): Promise<
    FetcherResponse<FindAllEstablishmentPages>
  > {
    const response = await api.get<FindAllEstablishmentPages>('/v1/page');

    return response;
  },

  async findPageById(id: string): Promise<FetcherResponse<FindPageById>> {
    const response = await api.get<FindPageById>(`/v1/page/${id}`);

    return response;
  },

  async create(
    dto: CreatePageRequest,
  ): Promise<FetcherResponse<CreatePageResponse>> {
    const response = await api.post<CreatePageResponse>('/v1/page', dto);

    return response;
  },

  async update(
    { id, ...dto }: UpdatePageRequest,
    headers?: Record<string, string>,
  ): Promise<FetcherResponse<void>> {
    const response = await api.put<void>(`/v1/page/${id}`, dto, { headers });

    return response;
  },

  async delete(id: string): Promise<FetcherResponse<void>> {
    const response = await api.delete<void>(`/v1/page/${id}`);

    return response;
  },

  async toggleActive({
    id,
    ...dto
  }: ToggleActivePageRequest): Promise<FetcherResponse<void>> {
    const response = await api.put<void>(`/v1/page/${id}/active`, dto);

    return response;
  },
};
