import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import z from 'zod';
import { TranslationAdminPersonalizationConstants } from '../_constants/translation';

const fontFamilySchema = z.string();

const baseFontSizeSchema = z.string();

const fileSchema = z.any().nullable();

const getSchema = (t: Translator) => {
  const colorSchema = z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, t('errors.colorInvalid'));

  return z.object({
    name: requiredCommonFieldSchema(t('errors.nameRequired')).max(
      255,
      t('errors.nameMaxLength'),
    ),
    description: z.string().optional(),
    primaryColor: colorSchema,
    secondaryColor: colorSchema,
    accentColor: colorSchema,
    backgroundColor: colorSchema,
    surfaceColor: colorSchema,
    textPrimaryColor: colorSchema,
    textSecondaryColor: colorSchema,
    font: fontFamilySchema,
    baseFontSize: baseFontSizeSchema,
    showRelatedProducts: z.boolean(),
    logo: fileSchema,
    favicon: fileSchema,
  });
};

export const personalizationSchemaInfer = getSchema(defaultSchemaTranslator);

export const usePersonalizationSchema = () => {
  const t = useGetTranslations(TranslationAdminPersonalizationConstants.path);

  return {
    personalizationSchema: getSchema(t),
  };
};
