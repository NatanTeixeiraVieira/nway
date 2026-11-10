import { FindPostalCodeInfosResponse } from '@/app/[locale]/establishment/register/address/_types/postal-code';

type AwesomeApiCepResponse = {
  cep: string;
  address_type: string;
  address_name: string;
  address: string;
  state: string;
  district: string;
  city: string;
  city_ibge: string;
  ddd: string;
};

export const postalCodeInfosService = {
  findByPostalCode: async (
    postalCode: string,
  ): Promise<FindPostalCodeInfosResponse> => {
    const cleanPostalCode = postalCode.replace(/\D/g, '');

    const response = await fetch(
      `https://cep.awesomeapi.com.br/json/${cleanPostalCode}`,
    );

    if (!response.ok) {
      throw new Error(`Postal code lookup failed: ${response.status}`);
    }

    const data: AwesomeApiCepResponse = await response.json();

    return {
      state: data.state,
      city: data.city,
      neighborhood: data.district,
      street: data.address,
    };
  },
} as const;
