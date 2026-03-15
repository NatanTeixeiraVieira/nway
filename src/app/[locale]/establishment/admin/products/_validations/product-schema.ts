import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminProductsConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createProductSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    name: requiredCommonFieldSchema(translate('errors.nameRequired')),
    description: requiredCommonFieldSchema(
      translate('errors.descriptionRequired'),
    ),
    price: z.number().min(0, translate('errors.pricePositive')),
    active: z.boolean(),
    canBeReviewed: z.boolean(),
    categories: z
      .array(z.string())
      .min(1, translate('errors.selectAtLeastOneCategory')),
    promotion: z
      .object({
        active: z.boolean(),
        type: z.enum(['percentage', 'value']),
        discount: z.number().min(0),
        promotionalPrice: z.number().optional(),
        showOldPrice: z.boolean(),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      })
      .optional(),
  });
};

export const productSchemaInfer = createProductSchema();

export const getProductSchema = createProductSchema;

export const useProductSchema = () => {
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  return {
    productSchema: createProductSchema(t),
  };
};
