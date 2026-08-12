import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import z from 'zod';
import { TranslationAdminOpeningHourConstants } from '../_constants/translation';

const getSchema = (t: Translator) =>
  z.object({
    weekdayId: z.string().min(1, t('errors.weekdayRequired')),
    startTime: z.string().min(1, t('errors.startTimeRequired')),
    endTime: z.string().min(1, t('errors.endTimeRequired')),
  });

export const openingHourSchemaInfer = getSchema(defaultSchemaTranslator);

export const useOpeningHourSchema = () => {
  const t = useGetTranslations(TranslationAdminOpeningHourConstants.path);

  return {
    openingHourSchema: getSchema(t),
  };
};
