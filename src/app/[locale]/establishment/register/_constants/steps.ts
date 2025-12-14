import { getAddressSchema } from '../address/_validations/address-schema';
import { getConfirmationSchema } from '../confirmation/_validations/confirmation-schema';
import { getEstablishmentSchema } from '../establishment/_validations/establishment-schema';
import { getLoginSchema } from '../login/_validations/login-schema';
import { getResponsibleSchema } from '../responsible/_validations/responsible-schema';

const BasePath = '/establishment/register';

export const StepsInfos = {
  address: {
    path: `${BasePath}/address`,
    name: 'address',
    schema: getAddressSchema,
  },
  responsible: {
    path: `${BasePath}/responsible`,
    name: 'responsible',
    schema: getResponsibleSchema,
  },
  establishment: {
    path: `${BasePath}/establishment`,
    name: 'establishment',
    schema: getEstablishmentSchema,
  },
  login: {
    path: `${BasePath}/login`,
    name: 'login',
    schema: getLoginSchema,
  },
  confirmation: {
    path: `${BasePath}/confirmation`,
    name: 'confirmation',
    schema: getConfirmationSchema,
  },
} as const;

export const StepsList = Object.values(StepsInfos);

export const StepsStringsList = StepsList.map(({ name }) => name);
