import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationCustomerLoginConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    email: z.email(t('errors.emailInvalid')),
    password: requiredCommonFieldSchema(t('errors.passwordRequired')).min(
      8,
      t('errors.passwordMinLength'),
    ),
  });
};

export const customerLoginSchemaInfer = getSchema(defaultSchemaTranslator);

export const getCustomerLoginSchema = async () => {
  const t = await getTranslations(TranslationCustomerLoginConstants.path);

  return {
    customerLoginSchema: getSchema(t),
  };
};

export const useCustomerLoginSchema = () => {
  const t = useGetTranslations(TranslationCustomerLoginConstants.path);

  return {
    customerLoginSchema: getSchema(t),
  };
};
