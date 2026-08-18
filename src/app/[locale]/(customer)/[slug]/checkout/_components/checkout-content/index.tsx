'use client';

import { Skeleton } from '@/components/ui/skeleton';
import AddressSection from '../address-section';
import OrderSummaryPanel from '../order-summary-panel';
import PaymentMethodSelector from '../payment-method-selector';
import { useCheckoutContent } from './checkout-content';

type Props = {
  slug: string;
};

export default function CheckoutContent({ slug }: Props) {
  const {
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
    hasMissingCustomFieldAnswers,
  } = useCheckoutContent({ slug });

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">{t('title')}</h1>

      {isLoadingCart ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <AddressSection
              t={t}
              defaultAddress={defaultAddress}
              hasDefaultAddress={hasDefaultAddress}
              form={addressForm}
              onCepBlur={handleCepBlur}
              statesData={statesData}
              citiesData={citiesData}
            />

            <PaymentMethodSelector
              t={t}
              paymentMethods={paymentMethods}
              isLoading={isLoadingPaymentMethods}
              selectedPaymentMethodId={selectedPaymentMethodId}
              onSelect={setSelectedPaymentMethodId}
            />
          </div>

          <OrderSummaryPanel
            t={t}
            cart={cart}
            hasDefaultAddress={hasDefaultAddress}
            deliveryQuote={deliveryQuote}
            isLoadingDeliveryQuote={isLoadingDeliveryQuote}
            onConfirm={handleConfirm}
            isConfirming={isConfirming}
            canConfirm={canConfirm}
            hasMissingCustomFieldAnswers={hasMissingCustomFieldAnswers}
          />
        </div>
      )}
    </div>
  );
}
