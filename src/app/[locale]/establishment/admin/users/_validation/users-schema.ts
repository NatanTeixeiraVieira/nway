import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminUsersConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createUsersSchema = (isUpdate = false, t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    name: requiredCommonFieldSchema(translate('errors.nameRequired')),
    email: z.email(),
    password: isUpdate
      ? z
          .string()
          .transform((value) => (value === '' ? undefined : value))
          .optional()
          .refine((value) => !value || value.length >= 8, {
            message: translate('errors.passwordMin'),
          })
      : requiredCommonFieldSchema(translate('errors.passwordRequired')).min(
          8,
          translate('errors.passwordMin'),
        ),
    roleId: requiredCommonFieldSchema(translate('errors.roleRequired')),
    active: z.boolean(),
  });
};

export const usersSchemaInfer = createUsersSchema();

export const getUsersSchema = createUsersSchema;

export const useUsersSchema = (isUpdate: boolean) => {
  const t = useGetTranslations(TranslationAdminUsersConstants.pathUsers);
  return {
    usersSchema: createUsersSchema(isUpdate, t),
  };
};
