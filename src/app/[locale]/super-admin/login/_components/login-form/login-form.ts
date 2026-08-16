import { superAdminRedirectWhenAuthenticated } from '@/constants/redirects';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useLoginRedirect } from '@/hooks/use-login-redirect';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { TranslationSuperAdminLoginConstants } from '../../_constants/translation';
import { superAdminLoginService } from '../../_services/login.service';
import { LoginFormData } from '../../_types/login-form-data';
import { useLoginSchema } from '../../_validations/login-schema';

export const useSuperAdminLoginForm = () => {
  const t = useGetTranslations(TranslationSuperAdminLoginConstants.path);
  const { loginSchema } = useLoginSchema();
  const router = useRouter();
  const redirectTo = useLoginRedirect(superAdminRedirectWhenAuthenticated);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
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
    mutationFn: async (loginData: LoginFormData) => {
      return await superAdminLoginService.login(loginData);
    },

    onSuccess: () => {
      router.push(redirectTo);
    },
  });

  useErrorHandling({ error: loginError });

  const handleSubmit = form.handleSubmit((data: LoginFormData) => {
    mutateLogin(data);
  });

  return { form, isLoginPending, t, handleSubmit };
};
