import { customerRedirectWhenAuthenticated } from '@/constants/redirects';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useLoginRedirect } from '@/hooks/use-login-redirect';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { TranslationCustomerLoginConstants } from '../../_constants/translation';
import { customerLoginService } from '../../_services/customer-login.service';
import { CustomerLoginFormData } from '../../_types/customer-login-form-data';
import { useCustomerLoginSchema } from '../../_validations/customer-login-schema';

export const useCustomerLoginForm = () => {
  const t = useGetTranslations(TranslationCustomerLoginConstants.path);
  const { customerLoginSchema } = useCustomerLoginSchema();
  const router = useRouter();
  const redirectTo = useLoginRedirect(customerRedirectWhenAuthenticated);

  const form = useForm<CustomerLoginFormData>({
    resolver: zodResolver(customerLoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const {
    mutate: mutateLogin,
    isPending: isLoginPending,
    error: loginError,
  } = useMutation({
    mutationFn: async (loginData: CustomerLoginFormData) => {
      return await customerLoginService.login(loginData);
    },

    onSuccess: () => {
      router.push(redirectTo);
    },
  });

  useErrorHandling({ error: loginError });

  const handleSubmit = form.handleSubmit((data: CustomerLoginFormData) => {
    mutateLogin(data);
  });

  return { form, isLoginPending, t, handleSubmit };
};
