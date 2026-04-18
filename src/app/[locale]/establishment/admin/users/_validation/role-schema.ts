import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationAdminUsersConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createRoleSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z.object({
    name: requiredCommonFieldSchema(translate('errors.nameRequired')),
    description: z.string().optional(),
    functionalities: z.array(z.string()),
  });
};

export const roleSchemaInfer = createRoleSchema();

export const getRoleSchema = createRoleSchema;

export const useRolesSchema = () => {
  const t = useGetTranslations(TranslationAdminUsersConstants.pathRoles);
  return {
    rolesSchema: createRoleSchema(t),
  };
};
