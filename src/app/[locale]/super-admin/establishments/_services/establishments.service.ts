import { api, FetcherResponse } from '@/services/api';
import { PaginationParams } from '@/types/pagination';
import {
  DeactivateEstablishmentRequest,
  EstablishmentDetail,
  FindEstablishmentsPaginated,
  RemoveEstablishmentDeactivationRequest,
  RemoveEstablishmentSuspensionRequest,
  SuspendEstablishmentRequest,
} from '../_types/establishment';

export const establishmentsService = {
  async findAllPaginated(
    params: PaginationParams & { search?: string },
  ): Promise<FetcherResponse<FindEstablishmentsPaginated>> {
    const searchParams = new URLSearchParams();
    searchParams.set('page', String(params.page));
    searchParams.set('limit', String(params.limit));
    if (params.search) searchParams.set('search', params.search);

    return await api.get<FindEstablishmentsPaginated>(
      `/v1/super-admin/establishments?${searchParams}`,
      { authContext: 'super-admin' },
    );
  },

  async findDetail(id: string): Promise<FetcherResponse<EstablishmentDetail>> {
    return await api.get<EstablishmentDetail>(
      `/v1/super-admin/establishments/${id}`,
      { authContext: 'super-admin' },
    );
  },

  async suspend({
    id,
    ...body
  }: SuspendEstablishmentRequest): Promise<FetcherResponse<void>> {
    return await api.post<void>(
      `/v1/super-admin/establishments/${id}/suspend`,
      body,
      { authContext: 'super-admin' },
    );
  },

  async removeSuspension({
    id,
    ...body
  }: RemoveEstablishmentSuspensionRequest): Promise<FetcherResponse<void>> {
    return await api.post<void>(
      `/v1/super-admin/establishments/${id}/remove-suspension`,
      body,
      { authContext: 'super-admin' },
    );
  },

  async deactivate({
    id,
    ...body
  }: DeactivateEstablishmentRequest): Promise<FetcherResponse<void>> {
    return await api.post<void>(
      `/v1/super-admin/establishments/${id}/deactivate`,
      body,
      { authContext: 'super-admin' },
    );
  },

  async removeDeactivation({
    id,
    ...body
  }: RemoveEstablishmentDeactivationRequest): Promise<FetcherResponse<void>> {
    return await api.post<void>(
      `/v1/super-admin/establishments/${id}/remove-deactivation`,
      body,
      { authContext: 'super-admin' },
    );
  },
};
