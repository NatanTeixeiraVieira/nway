import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminProductsConstants } from '../_constants/translation';

// Mirrors MAX_PRODUCT_PRICE in the API's shared domain limits.
const MAX_PRODUCT_PRICE = 999_999.99;
const MAX_PRODUCT_CATEGORIES = 50;

const hasAtMostTwoDecimals = (value: number) =>
  Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;

type Translator = ReturnType<typeof useGetTranslations>;

const createProductSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z
    .object({
      name: requiredCommonFieldSchema(translate('errors.nameRequired')).max(
        250,
        translate('errors.nameTooLong'),
      ),
      description: z
        .string()
        .max(5000, translate('errors.descriptionTooLong'))
        .optional(),
      // The API rejects 0 (@IsPositive) and caps at MAX_PRODUCT_PRICE with
      // two decimal places, matching the numeric(10,2) column.
      price: z
        .number({ error: translate('errors.priceRequired') })
        .positive(translate('errors.pricePositive'))
        .max(MAX_PRODUCT_PRICE, translate('errors.priceTooHigh'))
        .refine(hasAtMostTwoDecimals, {
          message: translate('errors.priceDecimals'),
        }),
      active: z.boolean(),
      canBeReviewed: z.boolean(),
      categories: z
        .array(z.string())
        .min(1, translate('errors.selectAtLeastOneCategory'))
        .max(MAX_PRODUCT_CATEGORIES, translate('errors.tooManyCategories')),
      promotion: z
        .object({
          type: z.enum(['percent', 'value']).optional(),
          active: z.boolean().optional(),
          value: z
            .number({ error: translate('errors.promotionValueRequired') })
            .positive(translate('errors.promotionValuePositive'))
            .max(MAX_PRODUCT_PRICE, translate('errors.priceTooHigh'))
            .refine(hasAtMostTwoDecimals, {
              message: translate('errors.priceDecimals'),
            })
            .optional(),
          promotionalPrice: z.number().optional(),
          showOriginal: z.boolean().optional(),
          startAt: z.date().optional(),
          endAt: z.date().optional(),
        })
        .optional(),
      customFields: z
        .array(
          z.object({
            id: z.string().optional(),
            label: z
              .string()
              .min(1, translate('errors.customFieldLabelRequired'))
              .max(150, translate('errors.customFieldLabelTooLong')),
            fieldType: z.enum(['text', 'radio']),
            required: z.boolean(),
            displayOrder: z.number(),
            options: z.array(
              z.object({
                id: z.string().optional(),
                label: z
                  .string()
                  .min(1, translate('errors.customFieldOptionLabelRequired'))
                  .max(100, translate('errors.customFieldOptionLabelTooLong')),
                displayOrder: z.number(),
              }),
            ),
          }),
        ),
    })
    .superRefine((data, ctx) => {
      // The API requires every promotion field once a promotion is sent.
      if (!data.promotion?.active) return;

      const requiredFields = [
        ['type', 'errors.promotionTypeRequired'],
        ['value', 'errors.promotionValueRequired'],
        ['startAt', 'errors.promotionStartAtRequired'],
        ['endAt', 'errors.promotionEndAtRequired'],
      ] as const;

      requiredFields.forEach(([field, message]) => {
        const value = data.promotion![field];
        if (value == null || (typeof value === 'number' && isNaN(value))) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: translate(message),
            path: ['promotion', field],
          });
        }
      });
    })
    .superRefine((data, ctx) => {
      if (!data.promotion?.type || data.promotion?.value == null) return;

      if (data.promotion.type === 'percent' && data.promotion.value > 100) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: translate('errors.promotionPercentExceeds100'),
          path: ['promotion', 'value'],
        });
      }

      if (
        data.promotion.type === 'value' &&
        data.promotion.value > data.price
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: translate('errors.promotionValueExceedsPrice'),
          path: ['promotion', 'value'],
        });
      }
    })
    .superRefine((data, ctx) => {
      // The Promotion value object already rejects this on the API side; the
      // refinement exists so the user sees it inline instead of a 422.
      if (!data.promotion?.startAt || !data.promotion?.endAt) return;

      if (data.promotion.endAt <= data.promotion.startAt) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: translate('errors.promotionEndBeforeStart'),
          path: ['promotion', 'endAt'],
        });
      }

      if (data.promotion.endAt < new Date()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: translate('errors.promotionEndInPast'),
          path: ['promotion', 'endAt'],
        });
      }
    })
    .superRefine((data, ctx) => {
      data.customFields.forEach((field, index) => {
        if (
          field.fieldType === 'radio' &&
          (field.options.length < 2 || field.options.length > 5)
        ) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: translate('errors.customFieldOptionsCountInvalid'),
            path: ['customFields', index, 'options'],
          });
        }
      });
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
