import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationCustomerResendVerifyEmailConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    email: z.email(t('errors.emailInvalid')),
  });
};

export const resendVerifyEmailSchemaInfer = getSchema(defaultSchemaTranslator);

export const useResendVerifyEmailSchema = () => {
  const t = useGetTranslations(TranslationCustomerResendVerifyEmailConstants.path);

  return {
    resendVerifyEmailSchema: getSchema(t),
  };
};
