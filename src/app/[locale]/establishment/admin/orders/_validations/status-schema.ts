import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminOrdersConstants } from '../_constants/translation';

// Bounds mirror the API: name is varchar(100) with a 3-character minimum,
// description is capped at 1000, and colour has to be a hex triplet - the
// Color value object rejects anything else, so "red" was a guaranteed 422.
const HEX_COLOR = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

const getSchema = (t: Translator) =>
  z.object({
    name: z
      .string()
      .trim()
      .min(3, t('errors.nameInvalid'))
      .max(100, t('errors.nameInvalid')),
    description: z
      .string()
      .trim()
      .min(3, t('errors.descriptionInvalid'))
      .max(1000, t('errors.descriptionInvalid')),
    color: z.string().trim().regex(HEX_COLOR, t('errors.colorInvalid')),
    allowCancellation: z.boolean(),
  });

export const statusSchemaInfer = getSchema(defaultSchemaTranslator);

export const useStatusSchema = () => {
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  return {
    statusSchema: getSchema(t),
  };
};
