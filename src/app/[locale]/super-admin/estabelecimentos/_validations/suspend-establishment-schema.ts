import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationSuperAdminEstablishmentsConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createSuspendEstablishmentSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    durationInDays: z
      .number(translate('suspendDialog.errors.durationRequired'))
      .int()
      .min(1, translate('suspendDialog.errors.durationMin'))
      .max(30, translate('suspendDialog.errors.durationMax')),
    reason: requiredCommonFieldSchema(
      translate('suspendDialog.errors.reasonRequired'),
    ).min(5, translate('suspendDialog.errors.reasonMinLength')),
  });
};

export const suspendEstablishmentSchemaInfer =
  createSuspendEstablishmentSchema();

export const useSuspendEstablishmentSchema = () => {
  const t = useGetTranslations(
    TranslationSuperAdminEstablishmentsConstants.path,
  );

  return {
    suspendEstablishmentSchema: createSuspendEstablishmentSchema(t),
  };
};
