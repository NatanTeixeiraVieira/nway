import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationCustomerSettingsConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    name: requiredCommonFieldSchema(t('addresses.errors.nameRequired')),
    postalCode: requiredCommonFieldSchema(
      t('addresses.errors.postalCodeRequired'),
    ).min(8, t('addresses.errors.postalCodeInvalid')),
    street: requiredCommonFieldSchema(t('addresses.errors.streetRequired')),
    streetNumber: z.string().optional(),
    complement: z.string().optional(),
    neighborhood: z.string().optional(),
    state: requiredCommonFieldSchema(t('addresses.errors.stateRequired')),
    city: requiredCommonFieldSchema(t('addresses.errors.cityRequired')),
  });
};

export const customerAddressSchemaInfer = getSchema(defaultSchemaTranslator);

export const getCustomerAddressSchema = async () => {
  const t = await getTranslations(TranslationCustomerSettingsConstants.path);

  return {
    customerAddressSchema: getSchema(t),
  };
};

export const useCustomerAddressSchema = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);

  return {
    customerAddressSchema: getSchema(t),
  };
};
