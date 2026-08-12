'use client';

import { QueryKeys } from '@/constants/query-keys';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { cityService } from '@/services/city';
import { statesService } from '@/services/states';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { FocusEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CartQueryKeys } from '../../../_constants/query-keys';
import { cartService } from '../../../_services/cart.service';
import { customerAddressService } from '../../../_services/customer-address.service';
import { cartDeliveryPriceService } from '../../../cart/_services/delivery-price.service';
import { SettingsQueryKeys } from '../../../settings/_constants/query-keys';
import { postalCodeInfosService } from '../../../settings/_services/postal-code-infos.service';
import { CustomerAddressFormData } from '../../../settings/_types/customer-address-form-data';
import { useCustomerAddressSchema } from '../../../settings/_validations/customer-address-schema';
import { CheckoutQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerCheckoutConstants } from '../../_constants/translation';
import { orderService } from '../../_services/order.service';
import { paymentMethodService } from '../../_services/payment-method.service';

const EMPTY_FORM: CustomerAddressFormData = {
  name: '',
  postalCode: '',
  street: '',
  streetNumber: '',
  complement: '',
  neighborhood: '',
  state: '',
  city: '',
};

type Props = {
  slug: string;
};

export const useCheckoutContent = ({ slug }: Props) => {
  const t = useGetTranslations(TranslationCustomerCheckoutConstants.path);
  const router = useRouter();
  const queryClient = useQueryClient();

  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<
    string | null
  >(null);

  const { customerAddressSchema } = useCustomerAddressSchema();
  const addressForm = useForm<CustomerAddressFormData>({
    resolver: zodResolver(customerAddressSchema),
    defaultValues: EMPTY_FORM,
  });

  const state = addressForm.watch('state');
  const [postalCode, setPostalCode] = useState('');

  // ─── Cart ─────────────────────────────────────────────────────────────────
  const {
    data: cart,
    isLoading: isLoadingCart,
    error: cartError,
  } = useQuery({
    queryKey: CartQueryKeys.cart,
    queryFn: async () => (await cartService.getCart()).data,
  });
  useErrorHandling({ error: cartError });

  // ─── Address ──────────────────────────────────────────────────────────────
  const { data: addressesData, error: addressesError } = useQuery({
    queryKey: CheckoutQueryKeys.addresses,
    queryFn: async () => (await customerAddressService.findAll()).data,
  });
  useErrorHandling({ error: addressesError });

  const defaultAddress =
    addressesData?.items.find((address) => address.isDefault) ?? null;
  const hasDefaultAddress = !!defaultAddress;

  const { data: statesData } = useQuery({
    queryKey: SettingsQueryKeys.states,
    queryFn: () => statesService.findAllStates(),
    enabled: !hasDefaultAddress,
  });

  const { data: citiesData } = useQuery({
    queryKey: QueryKeys.citiesByState(state),
    queryFn: () => cityService.findCityByState(state),
    enabled: !hasDefaultAddress && !!state,
  });

  const { data: postalCodeInfosData } = useQuery({
    queryKey: SettingsQueryKeys.postalCodeInfos(postalCode),
    queryFn: () => postalCodeInfosService.findByPostalCode(postalCode),
    enabled: !hasDefaultAddress && postalCode.length === 8,
  });

  useEffect(() => {
    if (!postalCodeInfosData) return;

    const matchedState = statesData?.data.items.find(
      ({ name }) => postalCodeInfosData.state === name,
    );

    if (matchedState) {
      addressForm.setValue('state', matchedState.id);
    }

    addressForm.setValue('neighborhood', postalCodeInfosData.neighborhood);
    addressForm.setValue('street', postalCodeInfosData.street);
  }, [postalCodeInfosData]);

  useEffect(() => {
    if (!postalCodeInfosData || !citiesData?.data.items.length) return;

    const city = citiesData.data.items.find(
      ({ name }) => name === postalCodeInfosData.city,
    );

    if (city) {
      addressForm.setValue('city', city.id);
    }
  }, [citiesData]);

  const handleCepBlur = (event: FocusEvent<HTMLInputElement>) => {
    const { value } = event.target;

    if (value.length === 8) {
      setPostalCode(value);
    }
  };

  // ─── Delivery quote (only meaningful once there's a saved default address) ─
  const { data: deliveryQuote, isLoading: isLoadingDeliveryQuote } = useQuery({
    queryKey: CheckoutQueryKeys.deliveryQuote,
    queryFn: async () => (await cartDeliveryPriceService.getQuote()).data,
    enabled: hasDefaultAddress,
  });

  // ─── Payment methods ────────────────────────────────────────────────────
  const {
    data: paymentMethodsData,
    isLoading: isLoadingPaymentMethods,
    error: paymentMethodsError,
  } = useQuery({
    queryKey: CheckoutQueryKeys.paymentMethods,
    queryFn: async () => (await paymentMethodService.findActive()).data,
  });
  useErrorHandling({ error: paymentMethodsError });

  const paymentMethods = paymentMethodsData?.items ?? [];

  // ─── Confirm order ──────────────────────────────────────────────────────
  const {
    mutate: mutateCreateOrder,
    isPending: isConfirming,
    error: createOrderError,
  } = useMutation({
    mutationFn: () => {
      const addressValues = addressForm.getValues();

      return orderService.create({
        establishmentPaymentMethodId: selectedPaymentMethodId!,
        newAddress: hasDefaultAddress
          ? undefined
          : {
              name: addressValues.name,
              postalCode: addressValues.postalCode,
              street: addressValues.street,
              streetNumber: addressValues.streetNumber || null,
              complement: addressValues.complement || null,
              neighborhood: addressValues.neighborhood || null,
              cityId: addressValues.city,
            },
      });
    },
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: CartQueryKeys.cart });

      const query = data.newAddressId
        ? `?newAddressId=${data.newAddressId}`
        : '';

      router.push(`/${slug}/order-confirmation/${data.orderNumber}${query}`);
    },
  });
  useErrorHandling({ error: createOrderError });

  const handleConfirm = () => {
    if (!selectedPaymentMethodId) return;

    if (hasDefaultAddress) {
      mutateCreateOrder();
      return;
    }

    addressForm.handleSubmit(() => mutateCreateOrder())();
  };

  const canConfirm =
    !!selectedPaymentMethodId && !isConfirming && (cart?.itemCount ?? 0) > 0;

  return {
    t,
    cart,
    isLoadingCart,

    defaultAddress,
    hasDefaultAddress,
    addressForm,
    handleCepBlur,
    statesData,
    citiesData,

    deliveryQuote,
    isLoadingDeliveryQuote,

    paymentMethods,
    isLoadingPaymentMethods,
    selectedPaymentMethodId,
    setSelectedPaymentMethodId,

    handleConfirm,
    isConfirming,
    canConfirm,
  };
};
