export type CustomerProfile = {
  id: string;
  name: string;
  email: string;
  cpf: string | null;
  phoneNumber: string | null;
};

export type UpdateCustomerProfileRequest = {
  name: string;
  email: string;
  phoneNumber: string | null;
  cpf?: string;
};
