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
import { resendCheckEmailService } from '../../_services/resend-check-email';
import { ConfirmationFormData } from '../../_types/confirmation';
import { useConfirmationSchema } from '../../_validations/confirmation-schema';

const RESEND_COOLDOWN_SECONDS = 30;

const computeRemainingCooldownSeconds = (lastCodeSentAt: number): number => {
  const elapsedMs = Date.now() - lastCodeSentAt;
  const remainingMs = RESEND_COOLDOWN_SECONDS * 1000 - elapsedMs;
  return Math.max(0, Math.ceil(remainingMs / 1000));
};

type UseConfirmationFormProps = {
  initialLastCodeSentAt: number;
};

export const useConfirmationForm = ({
  initialLastCodeSentAt,
}: UseConfirmationFormProps) => {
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

  const [countdown, setCountdown] = useState<number>(() =>
    computeRemainingCooldownSeconds(initialLastCodeSentAt),
  );
  const resendDisabled = countdown > 0;

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setTimeout(() => setCountdown((current) => current - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const {
    mutate: mutateResendCode,
    isPending: isResendPending,
    error: resendError,
  } = useMutation({
    mutationFn: resendCheckEmailService.resend,

    onSuccess: () => {
      form.setValue('pin', '');
      setCountdown(RESEND_COOLDOWN_SECONDS);
    },
  });

  useErrorHandling({ error: resendError });

  const handleResendCode = (): void => {
    mutateResendCode();
  };

  const handleSubmit = form.handleSubmit(async ({ pin }) => {
    mutateCheckEmail({ pin });
  });

  return {
    form,
    resendDisabled: resendDisabled || isResendPending,
    countdown,
    isPending: isCheckEmailPending || isInitCheckoutPending,
    t,
    handleSubmit,
    handleResendCode,
  };
};
