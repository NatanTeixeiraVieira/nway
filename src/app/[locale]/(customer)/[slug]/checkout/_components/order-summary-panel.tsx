'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Translator } from '@/types/validations';
import Link from 'next/link';
import { Cart } from '../../_types/cart';
import { CartDeliveryQuote } from '../../_types/delivery-price';
import { formatCurrency } from '../../_utils/format-currency';

type Props = {
  t: Translator;
  cart: Cart | undefined;
  hasDefaultAddress: boolean;
  deliveryQuote: CartDeliveryQuote | undefined;
  isLoadingDeliveryQuote: boolean;
  onConfirm: () => void;
  isConfirming: boolean;
  canConfirm: boolean;
  hasMissingCustomFieldAnswers: boolean;
};

export default function OrderSummaryPanel({
  t,
  cart,
  hasDefaultAddress,
  deliveryQuote,
  isLoadingDeliveryQuote,
  onConfirm,
  isConfirming,
  canConfirm,
  hasMissingCustomFieldAnswers,
}: Props) {
  const subtotal = cart?.subtotal ?? 0;

  const freteValue =
    hasDefaultAddress && deliveryQuote?.available && deliveryQuote.price != null
      ? deliveryQuote.price
      : null;

  const freteLabel = !hasDefaultAddress
    ? t('summary.deliveryCalculatedOnConfirm')
    : isLoadingDeliveryQuote
      ? '...'
      : freteValue != null
        ? formatCurrency(freteValue)
        : t('summary.deliveryUnavailable');

  const total = subtotal + (freteValue ?? 0);

  return (
    <Card className="h-fit gap-4 p-6">
      <h2 className="text-lg font-bold">{t('summary.title')}</h2>

      <Separator />

      <div className="space-y-2">
        {cart?.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between text-sm"
          >
            <span className="flex items-center gap-2 text-muted-foreground">
              {item.quantity}x {item.name}
              {item.discountPercent != null && (
                <Badge className="bg-red-600 text-white hover:bg-red-600">
                  {item.discountPercent}% OFF
                </Badge>
              )}
            </span>
            <span>{formatCurrency(item.subtotal)}</span>
          </div>
        ))}
      </div>

      <Separator />

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{t('summary.subtotal')}</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{t('summary.delivery')}</span>
        <span>{freteLabel}</span>
      </div>

      <Separator />

      <div className="flex items-center justify-between">
        <span className="text-lg font-bold">{t('summary.total')}</span>
        <span className="text-lg font-bold">{formatCurrency(total)}</span>
      </div>

      <Button className="w-full" onClick={onConfirm} disabled={!canConfirm}>
        {isConfirming ? t('summary.confirming') : t('summary.confirm')}
      </Button>

      {!canConfirm && hasMissingCustomFieldAnswers && (
        <p className="text-center text-sm text-destructive">
          {t('summary.missingCustomFieldAnswers')}{' '}
          <Link href="/customer/cart" className="underline">
            {t('summary.goToCart')}
          </Link>
        </p>
      )}
    </Card>
  );
}
