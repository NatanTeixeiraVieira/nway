import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import { defaultSchemaTranslator } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentConfirmationConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    pin: z.string().length(6, {
      message: t('errors.pinLength'),
    }),
  });
};

export const confirmationSchemaInfer = getSchema(defaultSchemaTranslator);

export const getConfirmationSchema = async () => {
  const t = await getTranslations(
    TranslationRegisterEstablishmentConfirmationConstants.path,
  );

  return {
    confirmationSchema: getSchema(t),
  };
};

export const useConfirmationSchema = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConfirmationConstants.path,
  );

  return {
    confirmationSchema: getSchema(t),
  };
};
