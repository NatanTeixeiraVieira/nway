'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { customerAddressService } from '../../../../_services/customer-address.service';
import { TranslationCustomerOrderConfirmationConstants } from '../../_constants/translation';

type Props = {
  slug: string;
  orderNumber: string;
};

export const useOrderConfirmationContent = ({ slug, orderNumber }: Props) => {
  const t = useGetTranslations(
    TranslationCustomerOrderConfirmationConstants.path,
  );
  const searchParams = useSearchParams();
  const newAddressId = searchParams.get('newAddressId');

  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(!!newAddressId);

  const {
    mutate: mutateSetDefault,
    isPending: isSavingDefault,
    error: setDefaultError,
  } = useMutation({
    mutationFn: () => customerAddressService.setDefault(newAddressId!),
    onSuccess: () => {
      toast.success(t('saveAddressModal.success'));
      setIsSaveDialogOpen(false);
    },
  });
  useErrorHandling({ error: setDefaultError });

  const handleConfirmSaveAddress = () => {
    if (!newAddressId) return;
    mutateSetDefault();
  };

  const handleDismissSaveAddress = () => {
    setIsSaveDialogOpen(false);
  };

  return {
    t,
    slug,
    orderNumber,
    isSaveDialogOpen,
    handleConfirmSaveAddress,
    handleDismissSaveAddress,
    isSavingDefault,
  };
};
