import { api } from '@/services/api';

export type FindPostalCodeInfosResponse = {
  state: string;
  city: string;
  neighborhood: string;
  street: string;
};

export const postalCodeInfosService = {
  findByPostalCode: async (
    postalCode: string,
  ): Promise<FindPostalCodeInfosResponse> => {
    const response = await api.get<FindPostalCodeInfosResponse>(
      `/v1/reference/postalcode/${postalCode}`,
    );
    return response.data;
  },
} as const;
