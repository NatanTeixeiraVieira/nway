import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { TranslationCustomerVerifyEmailConstants } from '../../_constants/translation';
import { confirmEmailService } from '../../_services/confirm-email.service';

export const useVerifyEmailConfirmation = (customerId: string) => {
  const t = useGetTranslations(TranslationCustomerVerifyEmailConstants.path);
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const hasRequested = useRef(false);

  const { mutate, error, isPending, isSuccess, isError } = useMutation({
    mutationFn: confirmEmailService.confirm,
  });
  useErrorHandling({ error });

  useEffect(() => {
    if (hasRequested.current || !token) return;
    hasRequested.current = true;
    mutate({ customerId, token });
  }, [customerId, token, mutate]);

  return {
    t,
    hasToken: !!token,
    isPending,
    isSuccess,
    isError,
  };
};
