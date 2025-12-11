import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentAddressConstants } from '../_constants/translation';

export const useAddressSchema = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  const addressSchema = z.object({
    zipCode: requiredCommonFieldSchema(t('errors.zipCodeRequired')).min(
      8,
      t('errors.zipCodeInvalid'),
    ),
    state: requiredCommonFieldSchema(t('errors.stateRequired')),
    city: requiredCommonFieldSchema(t('errors.cityRequired')),
    neighborhood: requiredCommonFieldSchema(t('errors.neighborhoodRequired')),
    street: requiredCommonFieldSchema(t('errors.streetRequired')),
    number: requiredCommonFieldSchema(t('errors.numberRequired')),
    complement: z.string().optional(),
  });

  return {
    addressSchema,
  };
};
