import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  isValidCPF,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationCustomerSettingsConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    name: requiredCommonFieldSchema(t('personalData.errors.nameRequired')),
    email: requiredCommonFieldSchema(
      t('personalData.errors.emailRequired'),
    ).email(t('personalData.errors.emailInvalid')),
    cpf: z
      .string()
      .optional()
      .refine((value) => !value || isValidCPF(value), {
        message: t('personalData.errors.cpfInvalid'),
      }),
    phoneNumber: z.string().optional(),
  });
};

export const personalDataSchemaInfer = getSchema(defaultSchemaTranslator);

export const getPersonalDataSchema = async () => {
  const t = await getTranslations(TranslationCustomerSettingsConstants.path);

  return {
    personalDataSchema: getSchema(t),
  };
};

export const usePersonalDataSchema = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);

  return {
    personalDataSchema: getSchema(t),
  };
};
