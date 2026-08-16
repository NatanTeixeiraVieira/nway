import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationSuperAdminEstablishmentsConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createRemoveDeactivationSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    reason: requiredCommonFieldSchema(
      translate('removeDeactivationDialog.errors.reasonRequired'),
    ).min(5, translate('removeDeactivationDialog.errors.reasonMinLength')),
  });
};

export const removeDeactivationSchemaInfer = createRemoveDeactivationSchema();

export const useRemoveDeactivationSchema = () => {
  const t = useGetTranslations(
    TranslationSuperAdminEstablishmentsConstants.path,
  );

  return {
    removeDeactivationSchema: createRemoveDeactivationSchema(t),
  };
};
