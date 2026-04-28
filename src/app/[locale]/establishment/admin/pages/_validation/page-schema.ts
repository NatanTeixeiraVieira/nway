import { useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { getTranslations } from 'next-intl/server';
import z from 'zod';
import { TranslationAdminPagesConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    title: requiredCommonFieldSchema(t('errors.titleRequired')).max(255),
    menuLabel: requiredCommonFieldSchema(t('errors.menuLabelRequired')).max(
      100,
    ),
  });
};

export const pageSchemaInfer = getSchema(defaultSchemaTranslator);

export const getPageSchema = async () => {
  const t = await getTranslations(TranslationAdminPagesConstants.path);

  return {
    pageSchema: getSchema(t),
  };
};

export const usePageSchema = () => {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);

  return {
    pageSchema: getSchema(t),
  };
};
