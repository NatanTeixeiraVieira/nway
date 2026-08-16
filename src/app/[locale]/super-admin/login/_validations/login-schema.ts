import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationSuperAdminLoginConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    email: z.email(t('errors.emailInvalid')),
    password: requiredCommonFieldSchema(t('errors.passwordRequired')).min(
      8,
      t('errors.passwordMinLength'),
    ),
  });
};

export const loginSchemaInfer = getSchema(defaultSchemaTranslator);

export const getLoginSchema = async () => {
  const t = await getTranslations(TranslationSuperAdminLoginConstants.path);

  return {
    loginSchema: getSchema(t),
  };
};

export const useLoginSchema = () => {
  const t = useGetTranslations(TranslationSuperAdminLoginConstants.path);

  return {
    loginSchema: getSchema(t),
  };
};
