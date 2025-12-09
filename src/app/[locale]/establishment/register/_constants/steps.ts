const BasePath = '/establishment/register';

export const StepsInfos = {
  address: {
    path: `${BasePath}/address`,
    name: 'address',
  },
  responsible: {
    path: `${BasePath}/responsible`,
    name: 'responsible',
  },
  establishment: {
    path: `${BasePath}/establishment`,
    name: 'establishment',
  },
  login: {
    path: `${BasePath}/login`,
    name: 'login',
  },
  confirmation: {
    path: `${BasePath}/confirmation`,
    name: 'confirmation',
  },
} as const;

export const StepsList = Object.values(StepsInfos);

export const StepsStringsList = StepsList.map(({ name }) => name);
