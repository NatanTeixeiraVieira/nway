import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { TranslationEstablishmentResetPasswordConstants } from '../../_constants/translation';
import { resetPasswordService } from '../../_services/reset-password.service';
import { ResetPasswordFormData } from '../../_types/reset-password-form-data';
import { useResetPasswordSchema } from '../../_validations/reset-password-schema';

export const useResetPasswordForm = (collaboratorId: string) => {
  const t = useGetTranslations(TranslationEstablishmentResetPasswordConstants.path);
  const { resetPasswordSchema } = useResetPasswordSchema();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const {
    mutate: mutateResetPassword,
    isPending: isResetPasswordPending,
    isSuccess: isResetPasswordSuccess,
    error: resetPasswordError,
  } = useMutation({
    mutationFn: async (data: ResetPasswordFormData) => {
      return await resetPasswordService.reset({
        id: collaboratorId,
        token: token ?? '',
        password: data.password,
      });
    },
  });

  useErrorHandling({ error: resetPasswordError });

  const handleSubmit = form.handleSubmit((data: ResetPasswordFormData) => {
    mutateResetPassword(data);
  });

  return {
    t,
    form,
    hasToken: !!token,
    isResetPasswordPending,
    isResetPasswordSuccess,
    handleSubmit,
  };
};
