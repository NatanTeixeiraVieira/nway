import { Icon, IconName } from '@/components/icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { formatCurrency } from '@/utils/format-currency';

type Props = {
  t: Translator;
};

type PreviewProduct = {
  key: 'first' | 'second' | 'third';
  price: number;
  discountPercent?: number;
  tile: string;
  icon: IconName;
};

const PRODUCTS: PreviewProduct[] = [
  {
    key: 'first',
    price: 46.9,
    tile: 'bg-warning-muted text-warning-foreground',
    icon: 'ChefHat',
  },
  {
    key: 'second',
    price: 39.9,
    tile: 'bg-success-muted text-success-foreground',
    icon: 'ChefHat',
  },
  {
    key: 'third',
    price: 24,
    discountPercent: 15,
    tile: 'bg-destructive-muted text-destructive-strong',
    icon: 'Star',
  },
];

const ORDER_STEPS = [
  { key: 'received', state: 'done' },
  { key: 'preparing', state: 'current' },
  { key: 'delivering', state: 'pending' },
] as const;

const ORDER_TOTAL = 74.3;

const applyDiscount = (price: number, discountPercent?: number) =>
  discountPercent ? price * (1 - discountPercent / 100) : price;

/** Decorative composition of storefront + order UI; hidden from assistive tech. */
export default function HeroPreview({ t }: Props) {
  return (
    <div
      aria-hidden
      className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 relative mx-auto w-full max-w-[460px] pb-48 select-none motion-safe:duration-1000 lg:mr-0"
    >
      <div className="bg-card absolute -top-10 -right-1 z-20 flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-medium shadow-lg shadow-black/5 sm:-top-4 sm:-right-5">
        <span className="bg-accent text-accent-foreground flex size-6 items-center justify-center rounded-full">
          <Icon name="Truck" className="size-3.5" />
        </span>
        {t('preview.deliveryChip')}
      </div>

      <Card className="gap-0 overflow-hidden py-0 shadow-xl shadow-black/5">
        <div className="bg-brand flex items-center gap-3 px-5 py-4">
          <span className="text-brand flex size-9 shrink-0 items-center justify-center rounded-lg bg-white">
            <Icon name="Store" className="size-4" />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="truncate text-[15px] font-semibold text-white">
              {t('preview.storeName')}
            </span>
            <span className="text-brand-muted inline-flex items-center gap-1.5 text-xs">
              <span className="bg-success size-1.5 rounded-full" />
              {t('preview.storeOpen')}
            </span>
          </div>
        </div>

        <ul className="divide-y">
          {PRODUCTS.map((product) => {
            const finalPrice = applyDiscount(
              product.price,
              product.discountPercent,
            );

            return (
              <li
                key={product.key}
                className="flex items-center gap-3.5 px-5 py-3.5"
              >
                <div
                  className={cn(
                    'flex size-12 shrink-0 items-center justify-center rounded-lg',
                    product.tile,
                  )}
                >
                  <Icon name={product.icon} className="size-5" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-[14px] font-medium">
                    {t(`preview.products.${product.key}`)}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-primary-strong text-[13.5px] font-semibold">
                      {formatCurrency(finalPrice)}
                    </span>
                    {product.discountPercent != null && (
                      <>
                        <span className="text-muted-foreground-soft text-xs line-through">
                          {formatCurrency(product.price)}
                        </span>
                        <Badge
                          variant="promo"
                          className="h-5 px-1.5 text-[10.5px]"
                        >
                          {product.discountPercent}% OFF
                        </Badge>
                      </>
                    )}
                  </span>
                </div>

                <span className="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-md">
                  <Icon name="Plus" className="size-4" />
                </span>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card className="absolute bottom-0 -left-1 z-10 w-[270px] gap-3.5 p-4.5 shadow-xl shadow-black/10 sm:-left-10">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[14px] font-semibold">
            {t('preview.orderLabel')}
          </span>
          <Badge variant="neutral" className="h-6 gap-1.5 px-2 text-[11.5px]">
            <span className="bg-warning size-1.5 rounded-full" />
            {t('preview.orderStatus')}
          </Badge>
        </div>

        <ol className="flex flex-col gap-2.5">
          {ORDER_STEPS.map(({ key, state }) => (
            <li key={key} className="flex items-center gap-2.5 text-[13px]">
              <span
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-full',
                  state === 'done' && 'bg-success text-white',
                  state === 'current' && 'border-primary bg-accent border-2',
                  state === 'pending' && 'border-border-strong border-2',
                )}
              >
                {state === 'done' && <Icon name="Check" className="size-3" />}
              </span>
              <span
                className={cn(
                  state === 'pending'
                    ? 'text-muted-foreground-soft'
                    : 'text-foreground',
                  state === 'current' && 'font-medium',
                )}
              >
                {t(`preview.steps.${key}`)}
              </span>
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-between border-t pt-3 text-[13px]">
          <span className="text-muted-foreground">
            {t('preview.orderTotal')}
          </span>
          <span className="text-primary-strong font-semibold">
            {formatCurrency(ORDER_TOTAL)}
          </span>
        </div>
      </Card>
    </div>
  );
}
