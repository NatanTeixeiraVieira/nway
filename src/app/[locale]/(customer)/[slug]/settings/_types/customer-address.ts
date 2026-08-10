export type CustomerAddressCity = {
  id: string;
  name: string;
  stateUf: string;
};

export type CustomerAddress = {
  id: string;
  name: string;
  postalCode: string;
  street: string;
  streetNumber: string | null;
  complement: string | null;
  neighborhood: string | null;
  isDefault: boolean;
  city: CustomerAddressCity;
};

export type FindCustomerAddresses = {
  items: CustomerAddress[];
};

export type UpsertCustomerAddressRequest = {
  name: string;
  postalCode: string;
  street: string;
  streetNumber: string | null;
  complement: string | null;
  neighborhood: string | null;
  cityId: string;
};
