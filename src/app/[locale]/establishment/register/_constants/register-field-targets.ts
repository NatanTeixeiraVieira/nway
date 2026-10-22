import { StepName } from '../_types/steps';

type FieldTarget = { step: StepName; field: string };

// The register call is made on the login step, but its payload is assembled
// from every previous step under different names. These map what the API
// reports back to the step and form field the user actually filled in.
export const REGISTER_FIELD_TARGETS: Record<string, FieldTarget> = {
  postalCode: { step: 'address', field: 'postalCode' },
  neighborhood: { step: 'address', field: 'neighborhood' },
  street: { step: 'address', field: 'street' },
  streetNumber: { step: 'address', field: 'streetNumber' },
  complement: { step: 'address', field: 'complement' },

  responsibleName: { step: 'responsible', field: 'name' },
  responsibleCpf: { step: 'responsible', field: 'cpf' },
  responsiblePhoneNumber: { step: 'responsible', field: 'phoneNumber' },
  cpf: { step: 'responsible', field: 'cpf' },

  cnpj: { step: 'establishment', field: 'cnpj' },
  establishmentName: { step: 'establishment', field: 'establishmentName' },
  name: { step: 'establishment', field: 'establishmentName' },
  establishmentPhoneNumber: { step: 'establishment', field: 'phone' },
  slug: { step: 'establishment', field: 'urlSlug' },

  email: { step: 'login', field: 'email' },
  password: { step: 'login', field: 'password' },
};

// Codes whose field isn't (reliably) present in the response's `fields`.
export const REGISTER_CODE_TARGETS: Record<string, FieldTarget> = {
  POSTAL_CODE_NOT_FOUND: { step: 'address', field: 'postalCode' },
  CITY_NOT_FOUND: { step: 'address', field: 'postalCode' },
  INVALID_POSTAL_CODE: { step: 'address', field: 'postalCode' },

  INVALID_CPF: { step: 'responsible', field: 'cpf' },

  CNPJ_ALREADY_EXISTS: { step: 'establishment', field: 'cnpj' },
  CNPJ_NOT_FOUND: { step: 'establishment', field: 'cnpj' },
  INVALID_CNPJ: { step: 'establishment', field: 'cnpj' },
  SLUG_ALREADY_EXISTS: { step: 'establishment', field: 'urlSlug' },
  RESERVED_SLUG: { step: 'establishment', field: 'urlSlug' },
  INVALID_SLUG: { step: 'establishment', field: 'urlSlug' },

  EMAIL_ALREADY_IN_USE: { step: 'login', field: 'email' },
  INVALID_EMAIL: { step: 'login', field: 'email' },
};
