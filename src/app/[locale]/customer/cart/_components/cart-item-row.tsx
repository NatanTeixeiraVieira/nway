import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Translator } from '@/types/validations';
import { Minus, Package, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { CartItem } from '@/app/[locale]/(customer)/[slug]/_types/cart';
import { formatCurrency } from '@/app/[locale]/(customer)/[slug]/_utils/format-currency';

type Props = {
  item: CartItem;
  t: Translator;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRequestRemove: (productId: string) => void;
};

export default function CartItemRow({
  item,
  t,
  onIncrease,
  onDecrease,
  onRequestRemove,
}: Props) {
  return (
    <Card className="flex-row gap-4 p-4">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
        {item.mainImageUrl ? (
          <Image
            src={item.mainImageUrl}
            alt={item.name}
            width={96}
            height={96}
            className="h-full w-full object-cover"
          />
        ) : (
          <Package className="h-8 w-8 text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold">{item.name}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-lg font-bold">
                {formatCurrency(item.unitPrice)}
              </p>
              {item.discountPercent != null && item.showOriginalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  {formatCurrency(item.originalPrice)}
                </p>
              )}
              {item.discountPercent != null && (
                <Badge className="bg-red-600 text-white hover:bg-red-600">
                  {item.discountPercent}% OFF
                </Badge>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            aria-label={t('items.remove')}
            className="text-destructive hover:text-destructive"
            onClick={() => onRequestRemove(item.productId)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              disabled={item.quantity <= 1}
              onClick={() => onDecrease(item.productId)}
              aria-label={t('items.decrease')}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-6 text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onIncrease(item.productId)}
              aria-label={t('items.increase')}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            {t('items.subtotalLabel')}: {formatCurrency(item.subtotal)}
          </p>
        </div>
      </div>
    </Card>
  );
}
