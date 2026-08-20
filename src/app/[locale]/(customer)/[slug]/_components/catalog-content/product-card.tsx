import { Icon } from '@/components/icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { formatCurrency } from '@/utils/format-currency';
import Image from 'next/image';
import { ProductPublicItem } from '../../_types/product-public';
import RatingBadge from '../rating-badge';

type FavoriteButtonProps = {
  icon: 'heart' | 'x';
  isFavorited?: boolean;
  onToggle: (product: ProductPublicItem) => void;
};

type Props = {
  product: ProductPublicItem;
  t: Translator;
  onAddToCart: (product: ProductPublicItem) => void;
  onClick?: () => void;
  favoriteButton?: FavoriteButtonProps;
};

export default function ProductCard({
  product,
  t,
  onAddToCart,
  onClick,
  favoriteButton,
}: Props) {
  const category = product.categories[0];

  const stopPropagationIfClickable = (event: React.MouseEvent) => {
    if (onClick) event.stopPropagation();
  };

  return (
    <Card
      className={cn(
        'relative h-full gap-0 overflow-hidden py-0',
        onClick && 'cursor-pointer',
      )}
      onClick={onClick}
    >
      {product.discountPercent != null && (
        <Badge variant="promo" className="absolute top-3 left-3 z-10 h-6">
          {product.discountPercent}% OFF
        </Badge>
      )}

      {favoriteButton && (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t(
            favoriteButton.icon === 'x'
              ? 'icons.removeFavorite'
              : 'icons.favorites',
          )}
          className="bg-card/90 hover:bg-card absolute top-2.5 right-2.5 z-10 size-[30px] rounded-md"
          onClick={(event) => {
            stopPropagationIfClickable(event);
            favoriteButton.onToggle(product);
          }}
        >
          {favoriteButton.icon === 'x' ? (
            <Icon name="X" className="size-4" />
          ) : (
            <Icon
              name="Heart"
              className={cn(
                'size-[15px]',
                favoriteButton.isFavorited
                  ? 'fill-current text-red-500'
                  : 'text-muted-foreground',
              )}
            />
          )}
        </Button>
      )}

      <div className="bg-muted flex aspect-[4/3] items-center justify-center">
        {product.mainImageUrl ? (
          <Image
            src={product.mainImageUrl}
            alt={product.name}
            width={400}
            height={300}
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon name="Package" className="text-muted-foreground size-10 opacity-60" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4.5 pb-5">
        {category && (
          <span className="text-muted-foreground-soft text-xs">
            {category.name}
          </span>
        )}

        <p className="text-[15.5px] leading-snug font-medium tracking-[-0.012em]">
          {product.name}
        </p>

        <RatingBadge
          averageRating={product.averageRating}
          reviewCount={product.reviewCount}
          t={t}
          size="sm"
        />

        <div className="mt-auto flex items-baseline gap-2 pt-0.5">
          <span className="text-[22px] font-semibold tracking-[-0.03em]">
            {formatCurrency(
              product.discountPercent != null
                ? product.finalPrice
                : product.price,
            )}
          </span>
          {product.discountPercent != null && product.showOriginalPrice && (
            <span className="text-muted-foreground-soft text-[12.5px] line-through">
              {formatCurrency(product.price)}
            </span>
          )}
        </div>

        <Button
          className="mt-0.5 h-[42px] w-full rounded-lg"
          onClick={(event) => {
            stopPropagationIfClickable(event);
            onAddToCart(product);
          }}
        >
          <Icon name="Plus" className="size-4" />
          {t('catalog.addButton')}
        </Button>
      </div>
    </Card>
  );
}
