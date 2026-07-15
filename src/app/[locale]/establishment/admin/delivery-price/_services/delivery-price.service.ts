import { api, FetcherResponse } from '@/services/api';
import { PaginationParams } from '@/types/pagination';
import {
  CreateDeliveryPriceRequest,
  DeliveryPrice,
  FindDeliveryPricePaginated,
  UpdateDeliveryPriceRequest,
} from '../_types/delivery-price';

export const deliveryPriceService = {
  findAllPaginated: async (
    params?: PaginationParams,
  ): Promise<FetcherResponse<FindDeliveryPricePaginated>> => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

    const query = searchParams.toString();
    const url = query ? `/v1/delivery-price?${query}` : '/v1/delivery-price';

    const response = await api.get<FindDeliveryPricePaginated>(url);

    return response;
  },

  create: async (
    data: CreateDeliveryPriceRequest,
  ): Promise<FetcherResponse<DeliveryPrice>> => {
    const response = await api.post<DeliveryPrice>('/v1/delivery-price', data);

    return response;
  },

  update: async ({
    id,
    ...data
  }: UpdateDeliveryPriceRequest): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(`/v1/delivery-price/${id}`, data);

    return response;
  },

  delete: async (id: string): Promise<FetcherResponse<void>> => {
    const response = await api.delete<void>(`/v1/delivery-price/${id}`);

    return response;
  },
};
