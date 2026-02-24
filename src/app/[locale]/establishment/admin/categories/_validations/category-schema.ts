import { getTranslations, useGetTranslations } from '@/i18n/get-translations';
import { Translator } from '@/types/validations';
import {
  defaultSchemaTranslator,
  requiredCommonFieldSchema,
} from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminCategoriesConstants } from '../_constants/translation';

const getSchema = (t: Translator) => {
  return z.object({
    name: requiredCommonFieldSchema(t('errors.nameRequired')).min(
      2,
      t('errors.nameMinLength'),
    ),
  });
};

export const categorySchemaInfer = getSchema(defaultSchemaTranslator);

export const getCategorySchema = async () => {
  const t = await getTranslations(TranslationAdminCategoriesConstants.path);

  return {
    categorySchema: getSchema(t),
  };
};

export const useCategorySchema = () => {
  const t = useGetTranslations(TranslationAdminCategoriesConstants.path);

  return {
    categorySchema: getSchema(t),
  };
};
