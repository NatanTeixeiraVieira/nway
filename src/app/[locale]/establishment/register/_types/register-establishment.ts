export type RegisterEstablishmentFormSteps = Partial<{
  address: {
    postalCode: string;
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
  establishment: {
    cnpj: string;
    legalName: string;
    establishmentName: string;
    phone: string;
    urlSlug: string;
  };
  login: {
    email: string;
  };
  confirmation: {
    establishmentId: string;
    lastCodeSentAt: number;
  };
}>;

export type RegisterEstablishmentRequest = {
  postalCode: string;
  neighborhood: string;
  street: string;
  streetNumber: string;
  complement?: string | null;
  responsibleName: string;
  responsibleCpf: string;
  responsiblePhoneNumber: string;
  cnpj: string;
  establishmentName: string;
  establishmentPhoneNumber: string;
  slug: string;
  email: string;
  password: string;
};

export type RegisterEstablishmentResponse = {
  id: string;
};
