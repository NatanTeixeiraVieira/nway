import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { CartDeliveryQuote } from '@/app/[locale]/(customer)/[slug]/_types/delivery-price';
import { formatCurrency } from '@/app/[locale]/(customer)/[slug]/_utils/format-currency';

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
    <Card className="h-fit gap-4 p-6">
      <h2 className="text-lg font-bold">{t('summary.title')}</h2>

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

      <Link
        href={`/${establishmentSlug}/checkout`}
        animated={false}
        className={cn(buttonVariants(), 'w-full')}
      >
        {t('summary.checkout')}
      </Link>

      <Link
        href={`/${establishmentSlug}`}
        animated={false}
        className={cn(
          buttonVariants({ variant: 'outline' }),
          'w-full',
        )}
      >
        {t('summary.continueShopping')}
      </Link>
    </Card>
  );
}
