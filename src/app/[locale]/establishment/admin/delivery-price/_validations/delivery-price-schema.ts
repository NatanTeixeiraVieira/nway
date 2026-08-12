import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import z from 'zod';
import { TranslationAdminDeliveryPriceConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    radiusKm: z
      .string()
      .min(1, t('errors.radiusRequired'))
      .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
        message: t('errors.radiusInvalid'),
      }),
    price: z
      .string()
      .min(1, t('errors.priceRequired'))
      .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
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
