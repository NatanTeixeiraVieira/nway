'use client';

import { PageHeading } from '@/components/page-heading';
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
  } = useCheckoutContent({ slug });

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-8 py-10">
      <PageHeading title={t('title')} />

      {isLoadingCart ? (
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
          </div>
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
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
            isDeliveryQuoteEnabled={isDeliveryQuoteEnabled}
            onConfirm={handleConfirm}
            isConfirming={isConfirming}
            canConfirm={canConfirm}
            hasMissingCustomFieldAnswers={hasMissingCustomFieldAnswers}
            hasUnavailableItems={hasUnavailableItems}
            isDeliveryUnavailable={isDeliveryUnavailable}
            isDeliveryQuoteFailed={isDeliveryQuoteFailed}
            isPostalCodeMissing={isPostalCodeMissing}
            isPaymentMethodMissing={isPaymentMethodMissing}
            isEstablishmentClosed={isEstablishmentClosed}
          />
        </div>
      )}
    </div>
  );
}
