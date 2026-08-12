import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminOrdersConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    name: z.string().trim().min(2, t('errors.nameInvalid')),
    description: z.string().trim().min(2, t('errors.descriptionInvalid')),
    color: z.string().trim().min(3, t('errors.colorInvalid')),
    allowCancellation: z.boolean(),
  });

export const statusSchemaInfer = getSchema(defaultSchemaTranslator);

export const useStatusSchema = () => {
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  return {
    statusSchema: getSchema(t),
  };
};
