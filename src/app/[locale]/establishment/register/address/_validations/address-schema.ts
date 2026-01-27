import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentAddressConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    postalCode: requiredCommonFieldSchema(t('errors.postalCodeRequired')).min(
      8,
      t('errors.postalCodeInvalid'),
    ),
    state: requiredCommonFieldSchema(t('errors.stateRequired')),
    city: requiredCommonFieldSchema(t('errors.cityRequired')),
    neighborhood: requiredCommonFieldSchema(t('errors.neighborhoodRequired')),
    street: requiredCommonFieldSchema(t('errors.streetRequired')),
    streetNumber: requiredCommonFieldSchema(t('errors.numberRequired')),
    complement: z.string().optional(),
  });
};

export const addressSchemaInfer = getSchema(defaultSchemaTranslator);

export const getAddressSchema = async () => {
  const t = await getTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  return {
    addressSchema: getSchema(t),
  };
};

export const useAddressSchema = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentAddressConstants.path,
  );

  return {
    addressSchema: getSchema(t),
  };
};
