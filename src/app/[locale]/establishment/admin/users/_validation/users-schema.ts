import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminUsersConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createUsersSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    name: requiredCommonFieldSchema(translate('errors.nameRequired')),
    email: z.email(),
    password: requiredCommonFieldSchema(
      translate('errors.passwordRequired'),
    ).min(8, translate('errors.passwordMin')),
    roleId: requiredCommonFieldSchema(translate('errors.roleRequired')),
    active: z.boolean(),
  });
};

export const usersSchemaInfer = createUsersSchema();

export const getUsersSchema = createUsersSchema;

export const useUsersSchema = () => {
  const t = useGetTranslations(TranslationAdminUsersConstants.pathUsers);
  return {
    usersSchema: createUsersSchema(t),
  };
};
