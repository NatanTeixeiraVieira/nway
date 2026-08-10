'use client';

import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { CartQueryKeys } from '../../../_constants/query-keys';
import { cartService } from '../../../_services/cart.service';
import { customerAddressService } from '../../../_services/customer-address.service';
import { CartPageQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerCartConstants } from '../../_constants/translation';
import { cartDeliveryPriceService } from '../../_services/delivery-price.service';

type Props = {
  slug: string;
};

export const useCartContent = ({ slug }: Props) => {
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
        productId,
        action,
      }: {
        productId: string;
        action: 'increment' | 'decrement';
      }) => cartService.updateQuantity(productId, { action }),
      onSuccess: invalidateCart,
    });
  useErrorHandling({ error: updateQuantityError });

  const {
    mutate: mutateRemoveItem,
    isPending: isRemoving,
    error: removeItemError,
  } = useMutation({
    mutationFn: (productId: string) => cartService.removeItem(productId),
    onSuccess: () => {
      invalidateCart();
      toast.success(t('items.removeSuccess'));
      setItemToRemove(null);
    },
  });
  useErrorHandling({ error: removeItemError });

  const handleIncrease = (productId: string) => {
    mutateUpdateQuantity({ productId, action: 'increment' });
  };

  const handleDecrease = (productId: string) => {
    mutateUpdateQuantity({ productId, action: 'decrement' });
  };

  const handleRequestRemove = (productId: string) => {
    setItemToRemove(productId);
  };

  const handleConfirmRemove = () => {
    if (!itemToRemove) return;
    mutateRemoveItem(itemToRemove);
  };

  return {
    t,
    slug,
    cart,
    isLoadingCart,
    hasAddresses,
    deliveryQuote,
    isLoadingDeliveryQuote,
    handleIncrease,
    handleDecrease,
    handleRequestRemove,
    handleConfirmRemove,
    itemToRemove,
    setItemToRemove,
    isRemoving,
  };
};
