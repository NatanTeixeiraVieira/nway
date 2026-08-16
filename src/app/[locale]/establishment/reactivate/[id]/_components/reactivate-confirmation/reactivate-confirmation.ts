import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { TranslationEstablishmentReactivateConstants } from '../../_constants/translation';
import { confirmReactivationService } from '../../_services/confirm-reactivation.service';

export const useReactivateConfirmation = (establishmentId: string) => {
  const t = useGetTranslations(TranslationEstablishmentReactivateConstants.path);
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const hasRequested = useRef(false);

  const {
    mutate,
    data,
    error,
    isPending,
    isSuccess,
    isError,
  } = useMutation({
    mutationFn: confirmReactivationService.confirm,
    onSuccess: ({ data }) => {
      if (data.status === 'payment_required') {
        window.location.href = data.paymentUpdateUrl;
      }
    },
  });
  useErrorHandling({ error });

  useEffect(() => {
    if (hasRequested.current || !token) return;
    hasRequested.current = true;
    mutate({ establishmentId, token });
  }, [establishmentId, token, mutate]);

  return {
    t,
    hasToken: !!token,
    isPending,
    isSuccess,
    isError,
    status: data?.data.status,
  };
};
