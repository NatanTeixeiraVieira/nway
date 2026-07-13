import { api, FetcherResponse } from '@/services/api';
import { PaginationParams } from '@/types/pagination';
import {
  ChangePaymentMethodActivationRequest,
  CreatePaymentMethodRequest,
  FindAllPaymentMethodDefault,
  FindPaymentMethodsPaginated,
  PaymentMethod,
  UpdatePaymentMethodRequest,
} from '../_types/payment-methods';

export const paymentMethodsService = {
  findAllPaginated: async (
    params?: PaginationParams,
  ): Promise<FetcherResponse<FindPaymentMethodsPaginated>> => {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));

    const query = searchParams.toString();
    const url = query ? `/v1/payment-method?${query}` : '/v1/payment-method';

    const response = await api.get<FindPaymentMethodsPaginated>(url);

    return response;
  },

  findAllDefault: async (): Promise<
    FetcherResponse<FindAllPaymentMethodDefault>
  > => {
    const response = await api.get<FindAllPaymentMethodDefault>(
      '/v1/payment-method/default',
    );

    return response;
  },

  create: async (
    data: CreatePaymentMethodRequest,
  ): Promise<FetcherResponse<PaymentMethod>> => {
    const response = await api.post<PaymentMethod>('/v1/payment-method', data);

    return response;
  },

  update: async ({
    id,
    ...data
  }: UpdatePaymentMethodRequest): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(`/v1/payment-method/${id}`, data);

    return response;
  },

  delete: async (id: string): Promise<FetcherResponse<void>> => {
    const response = await api.delete<void>(`/v1/payment-method/${id}`);

    return response;
  },

  changeActivation: async (
    data: ChangePaymentMethodActivationRequest,
  ): Promise<FetcherResponse<void>> => {
    const response = await api.put<void>(
      `/v1/payment-method/change-activation`,
      data,
    );

    return response;
  },
};
