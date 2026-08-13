import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationCustomerSettingsConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    reason: z.string().trim().min(1, t('orders.cancelDialog.errors.reasonRequired')),
  });

export const cancelOrderSchemaInfer = getSchema(defaultSchemaTranslator);

export const useCancelOrderSchema = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);

  return {
    cancelOrderSchema: getSchema(t),
  };
};
