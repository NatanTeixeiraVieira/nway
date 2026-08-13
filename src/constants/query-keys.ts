export const QueryKeys = {
  citiesByState: (stateId: string) => ['citiesByState', stateId],
  states: ['states'],
  postalCodeInfos: (postalCode: string) => ['postalCodeInfos', postalCode],
} as const;
