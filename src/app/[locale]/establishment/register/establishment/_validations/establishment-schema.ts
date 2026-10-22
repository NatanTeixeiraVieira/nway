import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  isValidCNPJ,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationRegisterEstablishmentConstants } from '../_constants/translation';

// Mirrors RESERVED_SLUGS in the API's slug value object (slug.vo.ts): these
// are path segments the frontend already routes on.
const RESERVED_SLUGS = new Set([
  'api',
  'br',
  'customer',
  'establishment',
  'privacy',
  'super-admin',
]);

const getSchema = (t: Translator) => {
  return z.object({
    cnpj: requiredCommonFieldSchema(t('errors.cnpjRequired'))
      .min(14, t('errors.cnpjInvalid'))
      .max(14, t('errors.cnpjInvalid'))
      .refine((value) => isValidCNPJ(value), {
        message: t('errors.cnpjInvalid'),
      }),
    legalName: requiredCommonFieldSchema(t('errors.legalNameRequired')),
    establishmentName: requiredCommonFieldSchema(
      t('errors.establishmentNameRequired'),
    )
      .min(3, t('errors.establishmentNameMinLength'))
      .max(150, t('errors.establishmentNameTooLong')),
    phone: requiredCommonFieldSchema(t('errors.phoneRequired')).regex(
      /^\d{10,11}$/,
      t('errors.phoneInvalid'),
    ),
    urlSlug: requiredCommonFieldSchema(t('errors.urlSlugRequired'))
      .max(150, t('errors.urlSlugTooLong'))
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, t('errors.urlSlugInvalid'))
      .refine((value) => !RESERVED_SLUGS.has(value), {
        message: t('errors.urlSlugReserved'),
      }),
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
