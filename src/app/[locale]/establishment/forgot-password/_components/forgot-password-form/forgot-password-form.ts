import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { TranslationEstablishmentForgotPasswordConstants } from '../../_constants/translation';
import { forgotPasswordService } from '../../_services/forgot-password.service';
import { ForgotPasswordFormData } from '../../_types/forgot-password-form-data';
import { useForgotPasswordSchema } from '../../_validations/forgot-password-schema';

export const useForgotPasswordForm = () => {
  const t = useGetTranslations(TranslationEstablishmentForgotPasswordConstants.path);
  const { forgotPasswordSchema } = useForgotPasswordSchema();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const {
    mutate: mutateForgotPassword,
    isPending: isForgotPasswordPending,
    isSuccess: isForgotPasswordSuccess,
    error: forgotPasswordError,
  } = useMutation({
    mutationFn: async (data: ForgotPasswordFormData) => {
      return await forgotPasswordService.requestReset(data);
    },
  });

  // The backend always responds 200 here, whether or not the email exists -
  // it never leaks that distinction. So an error reaching this hook can only
  // be a genuine network/infra failure, never "email not found": it is safe
  // (and correct) to show a real error toast instead of the success screen.
  useErrorHandling({ error: forgotPasswordError });

  const handleSubmit = form.handleSubmit((data: ForgotPasswordFormData) => {
    mutateForgotPassword(data);
  });

  return {
    form,
    t,
    isForgotPasswordPending,
    isForgotPasswordSuccess,
    handleSubmit,
  };
};
