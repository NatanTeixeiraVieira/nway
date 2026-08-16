import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationSuperAdminEstablishmentsConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createDeactivateEstablishmentSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    reason: requiredCommonFieldSchema(
      translate('deactivateDialog.errors.reasonRequired'),
    ).min(5, translate('deactivateDialog.errors.reasonMinLength')),
  });
};

export const deactivateEstablishmentSchemaInfer =
  createDeactivateEstablishmentSchema();

export const useDeactivateEstablishmentSchema = () => {
  const t = useGetTranslations(
    TranslationSuperAdminEstablishmentsConstants.path,
  );

  return {
    deactivateEstablishmentSchema: createDeactivateEstablishmentSchema(t),
  };
};
