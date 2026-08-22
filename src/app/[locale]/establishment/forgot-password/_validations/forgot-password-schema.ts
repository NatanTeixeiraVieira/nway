import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationEstablishmentForgotPasswordConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    email: z.email(t('errors.emailInvalid')),
  });
};

export const forgotPasswordSchemaInfer = getSchema(defaultSchemaTranslator);

export const useForgotPasswordSchema = () => {
  const t = useGetTranslations(
    TranslationEstablishmentForgotPasswordConstants.path,
  );

  return {
    forgotPasswordSchema: getSchema(t),
  };
};
