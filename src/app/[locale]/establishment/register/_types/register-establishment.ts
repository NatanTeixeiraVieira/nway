export type RegisterEstablishmentFormSteps = Partial<{
  address: {
    zipCode: string;
    state: string;
    city: string;
    neighborhood: string;
    street: string;
    streetNumber: string;
    complement?: string;
  };
  responsible: {
    name: string;
    cpf: string;
    phoneNumber: string;
  };
  establishment: {};
  login: {};
  confirmation: {};
}>;
