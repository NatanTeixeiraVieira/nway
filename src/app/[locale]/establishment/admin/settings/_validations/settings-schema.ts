import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import * as z from 'zod';
import { TranslationAdminSettingsConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    name: z.string().min(1, t('errors.nameRequired')),
    description: z.string().max(160, t('errors.descriptionMaxLength')),
    slug: z
      .string()
      .min(1, t('errors.slugRequired'))
      .regex(/^[a-z0-9-]+$/, t('errors.slugInvalid')),
  });

export const settingsSchemaInfer = getSchema(defaultSchemaTranslator);

export const useSettingsSchema = () => {
  const t = useGetTranslations(TranslationAdminSettingsConstants.path);

  return {
    settingsSchema: getSchema(t),
  };
};
