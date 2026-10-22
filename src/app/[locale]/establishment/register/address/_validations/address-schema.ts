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
    postalCode: requiredCommonFieldSchema(t('errors.postalCodeRequired')).regex(
      /^\d{8}$/,
      t('errors.postalCodeInvalid'),
    ),
    state: requiredCommonFieldSchema(t('errors.stateRequired')),
    city: requiredCommonFieldSchema(t('errors.cityRequired')),
    neighborhood: requiredCommonFieldSchema(
      t('errors.neighborhoodRequired'),
    ).max(80, t('errors.neighborhoodTooLong')),
    street: requiredCommonFieldSchema(t('errors.streetRequired')).max(
      120,
      t('errors.streetTooLong'),
    ),
    streetNumber: requiredCommonFieldSchema(t('errors.numberRequired')).max(
      10,
      t('errors.numberTooLong'),
    ),
    complement: z
      .string()
      .trim()
      .max(150, t('errors.complementTooLong'))
      .optional(),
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
