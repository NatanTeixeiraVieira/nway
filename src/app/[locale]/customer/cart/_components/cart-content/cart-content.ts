'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { CartQueryKeys } from '@/app/[locale]/(customer)/[slug]/_constants/query-keys';
import { cartService } from '@/app/[locale]/(customer)/[slug]/_services/cart.service';
import { SetCartItemAnswersRequest } from '@/app/[locale]/(customer)/[slug]/_types/cart';
import { customerAddressService } from '@/app/[locale]/(customer)/[slug]/_services/customer-address.service';
import { cartDeliveryPriceService } from '@/app/[locale]/(customer)/[slug]/_services/delivery-price.service';
import { CartPageQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerCartConstants } from '../../_constants/translation';

export const useCartContent = () => {
  const t = useGetTranslations(TranslationCustomerCartConstants.path);
  const queryClient = useQueryClient();

  const [itemToRemove, setItemToRemove] = useState<string | null>(null);

  const {
    data: cart,
    isLoading: isLoadingCart,
    error: cartError,
  } = useQuery({
    queryKey: CartQueryKeys.cart,
    queryFn: async () => (await cartService.getCart()).data,
  });
  useErrorHandling({ error: cartError });

  const itemCount = cart?.itemCount ?? 0;

  const { data: addressesData } = useQuery({
    queryKey: CartPageQueryKeys.addresses,
    queryFn: async () => (await customerAddressService.findAll()).data,
  });

  const hasAddresses = (addressesData?.items.length ?? 0) > 0;

  const {
    data: deliveryQuote,
    isLoading: isLoadingDeliveryQuote,
  } = useQuery({
    queryKey: CartPageQueryKeys.deliveryQuote,
    queryFn: async () => (await cartDeliveryPriceService.getQuote()).data,
    enabled: itemCount > 0 && hasAddresses,
  });

  const invalidateCart = () => {
    queryClient.invalidateQueries({ queryKey: CartQueryKeys.cart });
  };

  const { mutate: mutateUpdateQuantity, error: updateQuantityError } =
    useMutation({
      mutationFn: ({
        cartItemId,
        action,
      }: {
        cartItemId: string;
        action: 'increment' | 'decrement';
      }) => cartService.updateQuantity(cartItemId, { action }),
      onSuccess: invalidateCart,
    });
  useErrorHandling({ error: updateQuantityError });

  const {
    mutate: mutateRemoveItem,
    isPending: isRemoving,
    error: removeItemError,
  } = useMutation({
    mutationFn: (cartItemId: string) => cartService.removeItem(cartItemId),
    onSuccess: () => {
      invalidateCart();
      toast.success(t('items.removeSuccess'));
      setItemToRemove(null);
    },
  });
  useErrorHandling({ error: removeItemError });

  const {
    mutate: mutateSetAnswers,
    isPending: isSavingAnswers,
    error: setAnswersError,
  } = useMutation({
    mutationFn: ({
      cartItemId,
      answers,
    }: {
      cartItemId: string;
      answers: SetCartItemAnswersRequest['answers'];
    }) => cartService.setItemAnswers(cartItemId, { answers }),
    onSuccess: invalidateCart,
  });
  useErrorHandling({ error: setAnswersError });

  const handleIncrease = (cartItemId: string) => {
    mutateUpdateQuantity({ cartItemId, action: 'increment' });
  };

  const handleDecrease = (cartItemId: string) => {
    mutateUpdateQuantity({ cartItemId, action: 'decrement' });
  };

  const handleRequestRemove = (cartItemId: string) => {
    setItemToRemove(cartItemId);
  };

  const handleConfirmRemove = () => {
    if (!itemToRemove) return;
    mutateRemoveItem(itemToRemove);
  };

  const handleSaveAnswers = (
    cartItemId: string,
    answers: SetCartItemAnswersRequest['answers'],
  ) => {
    mutateSetAnswers({ cartItemId, answers });
  };

  return {
    t,
    cart,
    isLoadingCart,
    hasAddresses,
    deliveryQuote,
    isLoadingDeliveryQuote,
    handleIncrease,
    handleDecrease,
    handleRequestRemove,
    handleConfirmRemove,
    handleSaveAnswers,
    isSavingAnswers,
    itemToRemove,
    setItemToRemove,
    isRemoving,
  };
};
