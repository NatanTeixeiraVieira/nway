'use client';

import { CustomerAddressFormData } from '@/app/[locale]/customer/settings/_types/customer-address-form-data';
import { useCustomerAddressSchema } from '@/app/[locale]/customer/settings/_validations/customer-address-schema';
import { QueryKeys } from '@/constants/query-keys';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { useRouter } from '@/i18n/navigation';
import { cityService } from '@/services/city';
import { postalCodeInfosService } from '@/services/postal-code-infos.service';
import { statesService } from '@/services/states';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FocusEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CartQueryKeys } from '../../../_constants/query-keys';
import { cartService } from '../../../_services/cart.service';
import { customerAddressService } from '../../../_services/customer-address.service';
import { cartDeliveryPriceService } from '../../../_services/delivery-price.service';
import { CheckoutQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerCheckoutConstants } from '../../_constants/translation';
import { establishmentPublicService } from '../../../_services/establishment-public.service';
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
  const {
    data: addressesData,
    isLoading: isLoadingAddresses,
    error: addressesError,
  } = useQuery({
    queryKey: CheckoutQueryKeys.addresses,
    queryFn: async () => (await customerAddressService.findAll()).data,
  });
  useErrorHandling({ error: addressesError });

  const defaultAddress =
    addressesData?.items.find((address) => address.isDefault) ?? null;
  const hasDefaultAddress = !!defaultAddress;

  const { data: statesData } = useQuery({
    queryKey: QueryKeys.states,
    queryFn: () => statesService.findAllStates(),
    enabled: !hasDefaultAddress,
  });

  const { data: citiesData } = useQuery({
    queryKey: QueryKeys.citiesByState(state),
    queryFn: () => cityService.findCityByState(state),
    enabled: !hasDefaultAddress && !!state,
  });

  const { data: postalCodeInfosData } = useQuery({
    queryKey: QueryKeys.postalCodeInfos(postalCode),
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

    setPostalCode(value.length === 8 ? value : '');
  };

  // ─── Delivery quote ───────────────────────────────────────────────────────
  // The API quotes the default address when there is one, so the typed postal
  // code only takes part while the customer has none.
  const quotePostalCode = hasDefaultAddress ? '' : postalCode;
  const isDeliveryQuoteEnabled = hasDefaultAddress || !!postalCode;

  const {
    data: deliveryQuote,
    isLoading: isLoadingDeliveryQuote,
    error: deliveryQuoteError,
  } = useQuery({
    queryKey: CheckoutQueryKeys.deliveryQuote(quotePostalCode),
    queryFn: async () =>
      (await cartDeliveryPriceService.getQuote(quotePostalCode || undefined))
        .data,
    enabled: isDeliveryQuoteEnabled,
  });
  useErrorHandling({ error: deliveryQuoteError });

  // ─── Establishment (opening hours) ─────────────────────────────────────
  const { data: establishment } = useQuery({
    queryKey: CheckoutQueryKeys.establishment,
    queryFn: async () =>
      (await establishmentPublicService.findBySlug(slug)).data,
  });

  const isEstablishmentClosed = !!establishment && !establishment.isOpenNow;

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

  const hasMissingCustomFieldAnswers =
    (cart?.items.length ?? 0) > 0 &&
    !cart!.items.every((item) =>
      item.customFields.every(
        (field) => !field.required || !!field.currentAnswer,
      ),
    );

  const hasUnavailableItems = !!cart?.items.some((item) => !item.active);

  const isDeliveryQuoteFailed = !!deliveryQuoteError;

  const isDeliveryUnavailable =
    isDeliveryQuoteEnabled &&
    !isLoadingDeliveryQuote &&
    !isDeliveryQuoteFailed &&
    !deliveryQuote?.available;

  const isPostalCodeMissing =
    !isLoadingAddresses && !hasDefaultAddress && !postalCode;

  const isPaymentMethodMissing =
    !isLoadingPaymentMethods &&
    paymentMethods.length > 0 &&
    !selectedPaymentMethodId;

  const canConfirm =
    !!selectedPaymentMethodId &&
    !isConfirming &&
    (cart?.itemCount ?? 0) > 0 &&
    !hasMissingCustomFieldAnswers &&
    !hasUnavailableItems &&
    !!deliveryQuote?.available &&
    !isEstablishmentClosed;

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
    isDeliveryQuoteEnabled,

    paymentMethods,
    isLoadingPaymentMethods,
    selectedPaymentMethodId,
    setSelectedPaymentMethodId,

    handleConfirm,
    isConfirming,
    canConfirm,
    hasMissingCustomFieldAnswers,
    hasUnavailableItems,
    isDeliveryUnavailable,
    isDeliveryQuoteFailed,
    isPostalCodeMissing,
    isPaymentMethodMissing,
    isEstablishmentClosed,
  };
};
