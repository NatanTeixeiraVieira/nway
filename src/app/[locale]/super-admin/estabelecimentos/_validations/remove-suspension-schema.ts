import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationSuperAdminEstablishmentsConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createRemoveSuspensionSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    reason: requiredCommonFieldSchema(
      translate('removeSuspensionDialog.errors.reasonRequired'),
    ).min(5, translate('removeSuspensionDialog.errors.reasonMinLength')),
  });
};

export const removeSuspensionSchemaInfer = createRemoveSuspensionSchema();

export const useRemoveSuspensionSchema = () => {
  const t = useGetTranslations(
    TranslationSuperAdminEstablishmentsConstants.path,
  );

  return {
    removeSuspensionSchema: createRemoveSuspensionSchema(t),
  };
};
