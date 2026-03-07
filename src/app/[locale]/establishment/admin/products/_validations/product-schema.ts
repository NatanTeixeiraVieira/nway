import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';

const createProductSchema = (t?: (key: string) => string) => {
  const translate = t || ((key: string) => key);

  return z.object({
    name: requiredCommonFieldSchema(
      translate('establishment.admin.products.errors.nameRequired'),
    ),
    description: requiredCommonFieldSchema(
      translate('establishment.admin.products.errors.descriptionRequired'),
    ),
    price: z
      .number()
      .min(0, translate('establishment.admin.products.errors.pricePositive')),
    active: z.boolean(),
    categories: z
      .array(z.string())
      .min(
        1,
        translate(
          'establishment.admin.products.errors.selectAtLeastOneCategory',
        ),
      ),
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
  // TODO: implement with useGetTranslations when translations are added
  return productSchemaInfer;
};
