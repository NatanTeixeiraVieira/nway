import { customerRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { TranslationCustomerSettingsConstants } from '../../_constants/translation';
import { customerProfileService } from '../../_services/customer-profile.service';

export const useAccountSection = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    mutate,
    isPending,
    error: deactivateError,
  } = useMutation({
    mutationFn: customerProfileService.deactivateAccount,
    onSuccess: () => {
      setDialogOpen(false);
      toast.success(t('toasts.deactivateSuccess'));
      router.push(customerRedirectWhenNotAuthenticated);
    },
  });
  useErrorHandling({ error: deactivateError });

  return {
    t,
    dialogOpen,
    setDialogOpen,
    handleDeactivate: mutate,
    isPending,
  };
};
