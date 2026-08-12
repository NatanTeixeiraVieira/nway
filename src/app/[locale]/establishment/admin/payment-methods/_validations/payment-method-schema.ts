import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminPaymentMethodsConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    name: z.string().trim().min(2, t('errors.nameInvalid')),
  });

export const paymentMethodSchemaInfer = getSchema(defaultSchemaTranslator);

export const usePaymentMethodSchema = () => {
  const t = useGetTranslations(TranslationAdminPaymentMethodsConstants.path);

  return {
    paymentMethodSchema: getSchema(t),
  };
};
