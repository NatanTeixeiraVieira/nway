import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { resetFormDataCookies } from '../../../_actions/steps-action';
import { TranslationRegisterEstablishmentConfirmationConstants } from '../../_constants/translation';
import { checkEmailService } from '../../_services/check-email';
import { paymentService } from '../../_services/payment';
import { ConfirmationFormData } from '../../_types/confirmation';
import { useConfirmationSchema } from '../../_validations/confirmation-schema';

export const useConfirmationForm = () => {
  const t = useGetTranslations(
    TranslationRegisterEstablishmentConfirmationConstants.path,
  );
  const { confirmationSchema } = useConfirmationSchema();

  const form = useForm<ConfirmationFormData>({
    resolver: zodResolver(confirmationSchema),
    defaultValues: {
      pin: '',
    },
  });

  const {
    mutate: mutateCheckEmail,
    isPending: isCheckEmailPending,
    error: checkEmailError,
  } = useMutation({
    mutationFn: async (loginData: ConfirmationFormData) => {
      return await checkEmailService.checkEmail({
        checkEmailCode: loginData.pin,
      });
    },

    onSuccess: () => {
      mutateInitCheckout();
    },
  });

  useErrorHandling({ error: checkEmailError });

  const {
    mutate: mutateInitCheckout,
    isPending: isInitCheckoutPending,
    error: errorInitCheckout,
  } = useMutation({
    mutationFn: paymentService.initCheckout,

    onSuccess: async ({ data }) => {
      resetFormDataCookies();
      window.location.href = data.url;
    },
  });

  useErrorHandling({ error: errorInitCheckout });

  const [resendDisabled, setResendDisabled] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(30);

  useEffect(() => {
    if (resendDisabled && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }

    if (countdown === 0) {
      setResendDisabled(false);
    }
  }, [resendDisabled, countdown]);

  const handleResendCode = async (): Promise<void> => {
    form.setValue('pin', '');

    setResendDisabled(true);
    setCountdown(30);

    // Simulate API call to resend code
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  const handleSubmit = form.handleSubmit(async ({ pin }) => {
    mutateCheckEmail({ pin });
  });

  return {
    form,
    resendDisabled,
    countdown,
    isPending: isCheckEmailPending || isInitCheckoutPending,
    t,
    handleSubmit,
    handleResendCode,
  };
};
