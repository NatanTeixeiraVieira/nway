import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  isValidCNPJ,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    cnpj: requiredCommonFieldSchema(t('errors.cnpjRequired'))
      .min(14, t('errors.cnpjInvalid'))
      .max(14, t('errors.cnpjInvalid'))
      .refine((value) => isValidCNPJ(value), {
        message: t('errors.cnpjInvalid'),
      }),
    // cnpj: requiredCommonFieldSchema(t('errors.cnpjRequired'))
    //   .min(14, t('errors.cnpjInvalid'))
    //   .max(14, t('errors.cnpjInvalid')),
    legalName: requiredCommonFieldSchema(t('errors.legalNameRequired')),
    establishmentName: requiredCommonFieldSchema(
      t('errors.establishmentNameRequired'),
    ),
    phone: requiredCommonFieldSchema(t('errors.phoneRequired')),
    urlSlug: requiredCommonFieldSchema(t('errors.urlSlugRequired')),
  });
};

export const establishmentSchemaInfer = getSchema(defaultSchemaTranslator);

export const getEstablishmentSchema = async () => {
  const t = await getTranslations(
    TranslationRegisterEstablishmentConstants.path,
  );

  return {
    establishmentSchema: getSchema(t),
  };
};

export const useEstablishmentSchema = () => {
  const t = useGetTranslations(TranslationRegisterEstablishmentConstants.path);

  return {
    establishmentSchema: getSchema(t),
  };
};
