import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationEstablishmentResetPasswordConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z
    .object({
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

export const resetPasswordSchemaInfer = getSchema(defaultSchemaTranslator);

export const useResetPasswordSchema = () => {
  const t = useGetTranslations(
    TranslationEstablishmentResetPasswordConstants.path,
  );

  return {
    resetPasswordSchema: getSchema(t),
  };
};
