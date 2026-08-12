import { useGetTranslations } from '@/i18n/get-translations';
import { requiredCommonFieldSchema } from '@/validations/common-schemas';
import { z } from 'zod';
import { TranslationCustomerRegisterConstants } from '../_constants/translation';

type Translator = ReturnType<typeof useGetTranslations>;

const createCustomerRegisterSchema = (t?: Translator) => {
  const translate = t ? (key: string) => t(key) : (key: string) => key;

  return z
    .object({
      name: requiredCommonFieldSchema(translate('errors.nameRequired')).min(
        3,
        translate('errors.minLengthName'),
      ),
      email: z.email(translate('errors.emailInvalid')),
      password: z.string().min(8, translate('errors.passwordMinLength')),
      confirmPassword: requiredCommonFieldSchema(
        translate('errors.confirmPasswordRequired'),
      ),
      acceptTerms: z.boolean().refine((value) => value === true, {
        message: translate('errors.acceptTermsRequired'),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: translate('errors.passwordsDoNotMatch'),
      path: ['confirmPassword'],
    });
};

export const customerRegisterSchemaInfer = createCustomerRegisterSchema();

export const getCustomerRegisterSchema = createCustomerRegisterSchema;

export const useCustomerRegisterSchema = () => {
  const t = useGetTranslations(TranslationCustomerRegisterConstants.path);
  return {
    customerRegisterSchema: createCustomerRegisterSchema(t),
  };
};
