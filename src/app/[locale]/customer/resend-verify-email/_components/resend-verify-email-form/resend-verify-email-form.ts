import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { TranslationCustomerResendVerifyEmailConstants } from '../../_constants/translation';
import { resendVerifyEmailService } from '../../_services/resend-verify-email.service';
import { ResendVerifyEmailFormData } from '../../_types/resend-verify-email-form-data';
import { useResendVerifyEmailSchema } from '../../_validations/resend-verify-email-schema';

export const useResendVerifyEmailForm = () => {
  const t = useGetTranslations(TranslationCustomerResendVerifyEmailConstants.path);
  const { resendVerifyEmailSchema } = useResendVerifyEmailSchema();

  const form = useForm<ResendVerifyEmailFormData>({
    resolver: zodResolver(resendVerifyEmailSchema),
    defaultValues: { email: '' },
  });

  const {
    mutate: mutateResendVerifyEmail,
    isPending: isResendVerifyEmailPending,
    isSuccess: isResendVerifyEmailSuccess,
    error: resendVerifyEmailError,
  } = useMutation({
    mutationFn: async (data: ResendVerifyEmailFormData) => {
      return await resendVerifyEmailService.resend(data);
    },
  });

  // The backend always responds 200 here, whether or not the email exists
  // or is already verified - it never leaks that distinction. So an error
  // reaching this hook can only be a genuine network/infra failure.
  useErrorHandling({ error: resendVerifyEmailError });

  const handleSubmit = form.handleSubmit((data: ResendVerifyEmailFormData) => {
    mutateResendVerifyEmail(data);
  });

  return {
    form,
    t,
    isResendVerifyEmailPending,
    isResendVerifyEmailSuccess,
    handleSubmit,
  };
};
