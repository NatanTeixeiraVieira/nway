import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import z from 'zod';
import { TranslationAdminDeliveryPriceConstants } from '../_constants/translation';

// Mirrors the API: radius is numeric(5,1) and price numeric(6,2), both
// capped at 1000. Without the bounds and the decimal check here, the user
// only found out on submit - or, for the radius, got a 500.
const MAX_RADIUS_KM = 1000;
const MAX_PRICE = 1000;

const numericField = (maxDecimals: number, max: number) => (val: string) => {
  const parsed = Number(val);

  if (isNaN(parsed) || parsed < 0.1 || parsed > max) return false;

  const [, decimals = ''] = val.split('.');

  return decimals.length <= maxDecimals;
};

const getSchema = (t: Translator) =>
  z.object({
    radiusKm: z
      .string()
      .min(1, t('errors.radiusRequired'))
      .refine(numericField(1, MAX_RADIUS_KM), {
        message: t('errors.radiusInvalid'),
      }),
    price: z
      .string()
      .min(1, t('errors.priceRequired'))
      .refine(numericField(2, MAX_PRICE), {
        message: t('errors.priceInvalid'),
      }),
  });

export const deliveryPriceSchemaInfer = getSchema(defaultSchemaTranslator);

export const useDeliveryPriceSchema = () => {
  const t = useGetTranslations(TranslationAdminDeliveryPriceConstants.path);

  return {
    deliveryPriceSchema: getSchema(t),
  };
};
