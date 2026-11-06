'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SectionCard } from '@/components/section-card';
import Link from '@/components/link';
import { Translator } from '@/types/validations';
import { Cart } from '../../_types/cart';
import { CartDeliveryQuote } from '../../_types/delivery-price';
import { formatCurrency } from '@/utils/format-currency';

type Props = {
  t: Translator;
  cart: Cart | undefined;
  hasDefaultAddress: boolean;
  deliveryQuote: CartDeliveryQuote | undefined;
  isLoadingDeliveryQuote: boolean;
  isDeliveryQuoteEnabled: boolean;
  onConfirm: () => void;
  isConfirming: boolean;
  canConfirm: boolean;
  hasMissingCustomFieldAnswers: boolean;
  hasUnavailableItems: boolean;
  isDeliveryUnavailable: boolean;
  isDeliveryQuoteFailed: boolean;
  isPostalCodeMissing: boolean;
  isPaymentMethodMissing: boolean;
  isEstablishmentClosed: boolean;
};

export default function OrderSummaryPanel({
  t,
  cart,
  hasDefaultAddress,
  deliveryQuote,
  isLoadingDeliveryQuote,
  isDeliveryQuoteEnabled,
  onConfirm,
  isConfirming,
  canConfirm,
  hasMissingCustomFieldAnswers,
  hasUnavailableItems,
  isDeliveryUnavailable,
  isDeliveryQuoteFailed,
  isPostalCodeMissing,
  isPaymentMethodMissing,
  isEstablishmentClosed,
}: Props) {
  const subtotal = cart?.subtotal ?? 0;

  const freteValue =
    isDeliveryQuoteEnabled &&
    deliveryQuote?.available &&
    deliveryQuote.price != null
      ? deliveryQuote.price
      : null;

  const getFreteLabel = () => {
    if (!isDeliveryQuoteEnabled) return t('summary.deliveryEnterPostalCode');
    if (isLoadingDeliveryQuote) return '...';
    if (isDeliveryQuoteFailed) return t('summary.deliveryQuoteFailedLabel');
    if (freteValue != null) return formatCurrency(freteValue);

    return t('summary.deliveryUnavailable');
  };

  const total = subtotal + (freteValue ?? 0);

  return (
    <SectionCard
      className="h-fit"
      title={t('summary.title')}
      eyebrowTitle
      bodyClassName="p-0"
    >
      <div className="flex flex-col gap-3 border-b px-5 py-4.5">
        {cart?.items.map((item) => (
          <div
            key={item.id}
            className="flex items-baseline justify-between gap-3"
          >
            <span className="text-muted-foreground flex flex-wrap items-center gap-2 text-[13.5px]">
              {item.quantity}× {item.name}
              {item.discountPercent != null && (
                <Badge variant="promo" className="h-[22px] px-2 text-[11.5px]">
                  {item.discountPercent}% OFF
                </Badge>
              )}
              {!item.active && (
                <Badge
                  variant="destructive"
                  className="h-[22px] px-2 text-[11.5px]"
                >
                  {t('summary.itemUnavailable')}
                </Badge>
              )}
            </span>
            <span className="text-[13.5px] font-medium">
              {formatCurrency(item.subtotal)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 px-5 py-4.5">
        <div className="text-muted-foreground flex items-center justify-between text-sm">
          <span>{t('summary.subtotal')}</span>
          <span className="text-foreground">{formatCurrency(subtotal)}</span>
        </div>

        <div className="text-muted-foreground flex items-center justify-between text-sm">
          <span>{t('summary.delivery')}</span>
          <span className="text-foreground">{getFreteLabel()}</span>
        </div>

        <div className="flex items-end justify-between border-t pt-3.5">
          <span className="text-sm font-semibold">{t('summary.total')}</span>
          <span className="text-primary-strong text-[28px] leading-none font-semibold tracking-[-0.035em]">
            {formatCurrency(total)}
          </span>
        </div>

        <Button
          className="h-12 w-full rounded-lg text-[15px]"
          onClick={onConfirm}
          disabled={!canConfirm}
        >
          {isConfirming ? t('summary.confirming') : t('summary.confirm')}
        </Button>

        {!canConfirm && hasMissingCustomFieldAnswers && (
          <p className="text-destructive text-center text-[12.5px]">
            {t('summary.missingCustomFieldAnswers')}{' '}
            <Link href="/customer/cart" animated={false} className="underline">
              {t('summary.goToCart')}
            </Link>
          </p>
        )}

        {!canConfirm && hasUnavailableItems && (
          <p className="text-destructive text-center text-[12.5px]">
            {t('summary.unavailableItems')}{' '}
            <Link href="/customer/cart" animated={false} className="underline">
              {t('summary.goToCart')}
            </Link>
          </p>
        )}

        {!canConfirm && isPaymentMethodMissing && (
          <p className="text-destructive text-center text-[12.5px]">
            {t('summary.paymentMethodMissing')}
          </p>
        )}

        {!canConfirm && isPostalCodeMissing && (
          <p className="text-destructive text-center text-[12.5px]">
            {t('summary.postalCodeMissing')}
          </p>
        )}

        {!canConfirm && isDeliveryUnavailable && (
          <p className="text-destructive text-center text-[12.5px]">
            {hasDefaultAddress
              ? t('summary.deliveryUnavailableBlock')
              : t('summary.deliveryUnavailableForPostalCode')}
          </p>
        )}

        {!canConfirm && isDeliveryQuoteFailed && (
          <p className="text-destructive text-center text-[12.5px]">
            {t('summary.deliveryQuoteFailed')}
          </p>
        )}

        {!canConfirm && isEstablishmentClosed && (
          <p className="text-destructive text-center text-[12.5px]">
            {t('summary.establishmentClosed')}
          </p>
        )}
      </div>
    </SectionCard>
  );
}
