import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import z from 'zod';

const colorSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, 'Use a valid hex color');

const fontFamilySchema = z.string();

const baseFontSizeSchema = z.string();

const fileSchema = z.any().nullable();

const getSchema = () =>
  z.object({
    name: requiredCommonFieldSchema('Título é obrigatório').max(
      255,
      'Título deve ter no máximo 255 caracteres',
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

export const personalizationSchemaInfer = getSchema();

export const usePersonalizationSchema = () => ({
  personalizationSchema: getSchema(),
});
