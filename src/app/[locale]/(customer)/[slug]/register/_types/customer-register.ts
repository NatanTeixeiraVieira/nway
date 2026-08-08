export type CreateCustomerRequest = {
  name: string;
  email: string;
  password: string;
};

export type CreateCustomerResponse = {
  id: string;
};
