import { CartDeliveryQuote } from '@/app/[locale]/(customer)/[slug]/_types/delivery-price';
import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { formatCurrency } from '@/utils/format-currency';

type Props = {
  establishmentSlug: string;
  t: Translator;
  subtotal: number;
  hasAddresses: boolean;
  deliveryQuote: CartDeliveryQuote | undefined;
  isLoadingDeliveryQuote: boolean;
};

export default function OrderSummary({
  establishmentSlug,
  t,
  subtotal,
  hasAddresses,
  deliveryQuote,
  isLoadingDeliveryQuote,
}: Props) {
  const freteValue =
    hasAddresses && deliveryQuote?.available && deliveryQuote.price != null
      ? deliveryQuote.price
      : null;

  const freteLabel = !hasAddresses
    ? t('summary.deliveryCalculateAtCheckout')
    : isLoadingDeliveryQuote
      ? '...'
      : freteValue != null
        ? formatCurrency(freteValue)
        : t('summary.deliveryUnavailable');

  const total = subtotal + (freteValue ?? 0);

  return (
    <Card className="h-fit gap-3.5 p-5.5">
        <h2 className="eyebrow-label">{t('summary.title')}</h2>

        <div className="text-muted-foreground flex items-center justify-between text-sm">
          <span>{t('summary.subtotal')}</span>
          <span className="text-foreground">{formatCurrency(subtotal)}</span>
        </div>

        <div className="text-muted-foreground flex items-center justify-between text-sm">
          <span>{t('summary.delivery')}</span>
          <span className="text-foreground">{freteLabel}</span>
        </div>

        <div className="flex items-end justify-between border-t pt-3.5">
          <span className="text-sm font-semibold">{t('summary.total')}</span>
          <span className="text-primary-strong text-[28px] leading-none font-semibold tracking-[-0.035em]">
            {formatCurrency(total)}
          </span>
        </div>

        <Link
          href={`/${establishmentSlug}/checkout`}
          animated={false}
          className={cn(
            buttonVariants(),
            'h-12 w-full rounded-lg text-[15px] opacity-100',
          )}
        >
          {t('summary.checkout')}
          <Icon name="ArrowRight" className="size-4" />
        </Link>

        <Link
          href={`/${establishmentSlug}`}
          animated={false}
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'h-11 w-full rounded-lg opacity-100',
          )}
        >
          {t('summary.continueShopping')}
        </Link>
    </Card>
  );
}
