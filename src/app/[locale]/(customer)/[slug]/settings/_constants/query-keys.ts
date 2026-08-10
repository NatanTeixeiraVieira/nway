export const SettingsQueryKeys = {
  customerProfile: ['customerProfile'],
  customerAddresses: ['customerAddresses'],
  states: ['states'],
  postalCodeInfos: (postalCode: string) => ['postalCodeInfos', postalCode],
} as const;
