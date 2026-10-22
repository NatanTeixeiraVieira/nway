import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentLoginConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z
    .object({
      email: z
        .email(t('errors.emailInvalid'))
        .max(255, t('errors.emailTooLong')),
      password: requiredCommonFieldSchema(t('errors.passwordRequired')).min(
        8,
        t('errors.passwordMinLength'),
      ),
      confirmPassword: requiredCommonFieldSchema(
        t('errors.confirmPasswordRequired'),
      ),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('errors.passwordsDoNotMatch'),
      path: ['confirmPassword'],
    });
};

export const loginSchemaInfer = getSchema(defaultSchemaTranslator);

export const getLoginSchema = async () => {
  const t = await getTranslations(
    TranslationRegisterEstablishmentLoginConstants.path,
  );

  return {
    loginSchema: getSchema(t),
  };
};

export const useLoginSchema = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentLoginConstants.path,
  );

  return {
    loginSchema: getSchema(t),
  };
};
