import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  isValidCPF,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentResponsibleConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    name: requiredCommonFieldSchema(t('errors.nameRequired'))
      .min(3, t('errors.nameMinLength'))
      .max(80, t('errors.nameTooLong')),
    cpf: requiredCommonFieldSchema(t('errors.cpfInvalid'))
      .max(14, t('errors.cpfInvalid'))
      .refine((value) => isValidCPF(value), {
        message: t('errors.cpfInvalid'),
      }),
    phoneNumber: requiredCommonFieldSchema(t('errors.phoneRequired')).regex(
      /^\d{10,11}$/,
      t('errors.phoneInvalid'),
    ),
  });
};

export const responsibleSchemaInfer = getSchema(defaultSchemaTranslator);

export const getResponsibleSchema = async () => {
  const t = await getTranslations(
    TranslationRegisterEstablishmentResponsibleConstants.path,
  );

  return {
    responsibleSchema: getSchema(t),
  };
};

export const useResponsibleSchema = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentResponsibleConstants.path,
  );

  return {
    responsibleSchema: getSchema(t),
  };
};
