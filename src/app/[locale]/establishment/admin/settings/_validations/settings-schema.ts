import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import * as z from 'zod';
import { TranslationAdminSettingsConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    // Bounds mirror the API: name and slug are varchar(150). `name` also
    // gains a trim, so a whitespace-only value no longer passes.
    name: z
      .string()
      .trim()
      .min(1, t('errors.nameRequired'))
      .max(150, t('errors.nameMaxLength')),
    description: z.string().max(160, t('errors.descriptionMaxLength')),
    slug: z
      .string()
      .trim()
      .min(1, t('errors.slugRequired'))
      .max(150, t('errors.slugMaxLength'))
      .regex(/^[a-z0-9-]+$/, t('errors.slugInvalid')),
  });

export const settingsSchemaInfer = getSchema(defaultSchemaTranslator);

export const useSettingsSchema = () => {
  const t = useGetTranslations(TranslationAdminSettingsConstants.path);

  return {
    settingsSchema: getSchema(t),
  };
};
