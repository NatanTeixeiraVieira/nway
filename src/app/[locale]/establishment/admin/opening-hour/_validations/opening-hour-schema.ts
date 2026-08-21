import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import z from 'zod';
import { TranslationAdminOpeningHourConstants } from '../_constants/translation';

// Mirrors the API: wall-clock HH:mm, and closing must come after opening.
const TIME_OF_DAY = /^([01]\d|2[0-3]):[0-5]\d$/;

const getSchema = (t: Translator) =>
  z
    .object({
      weekdayId: z.string().min(1, t('errors.weekdayRequired')),
      startTime: z
        .string()
        .min(1, t('errors.startTimeRequired'))
        .regex(TIME_OF_DAY, t('errors.startTimeInvalid')),
      endTime: z
        .string()
        .min(1, t('errors.endTimeRequired'))
        .regex(TIME_OF_DAY, t('errors.endTimeInvalid')),
    })
    .refine((data) => data.endTime > data.startTime, {
      message: t('errors.endTimeBeforeStartTime'),
      path: ['endTime'],
    });

export const openingHourSchemaInfer = getSchema(defaultSchemaTranslator);

export const useOpeningHourSchema = () => {
  const t = useGetTranslations(TranslationAdminOpeningHourConstants.path);

  return {
    openingHourSchema: getSchema(t),
  };
};
