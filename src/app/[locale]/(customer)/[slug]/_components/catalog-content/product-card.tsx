import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { Heart, Package, ShoppingCart, X } from 'lucide-react';
import Image from 'next/image';
import RatingBadge from '../rating-badge';
import { ProductPublicItem } from '../../_types/product-public';
import { formatCurrency } from '../../_utils/format-currency';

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
      className={`relative gap-3 overflow-hidden py-0 pb-4 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {product.discountPercent != null && (
        <Badge className="absolute top-2 left-2 z-10 bg-red-600 text-white hover:bg-red-600">
          {product.discountPercent}% OFF
        </Badge>
      )}

      {favoriteButton && (
        <Button
          variant="ghost"
          size="icon"
          aria-label={t(
            favoriteButton.icon === 'x' ? 'icons.removeFavorite' : 'icons.favorites',
          )}
          className="absolute top-2 right-2 z-10 rounded-full bg-background/80 hover:bg-background"
          onClick={(event) => {
            stopPropagationIfClickable(event);
            favoriteButton.onToggle(product);
          }}
        >
          {favoriteButton.icon === 'x' ? (
            <X className="h-4 w-4" />
          ) : (
            <Heart
              className={cn(
                'h-4 w-4',
                favoriteButton.isFavorited && 'fill-current text-red-500',
              )}
            />
          )}
        </Button>
      )}

      <div className="flex aspect-square items-center justify-center bg-muted">
        {product.mainImageUrl ? (
          <Image
            src={product.mainImageUrl}
            alt={product.name}
            width={300}
            height={300}
            className="h-full w-full object-cover"
          />
        ) : (
          <Package className="h-10 w-10 text-muted-foreground" />
        )}
      </div>

      <CardContent className="space-y-2">
        {category && <Badge variant="secondary">{category.name}</Badge>}

        <p className="font-semibold">{product.name}</p>

        <RatingBadge
          averageRating={product.averageRating}
          reviewCount={product.reviewCount}
          t={t}
          size="sm"
        />

        {product.discountPercent != null ? (
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold">
              {formatCurrency(product.finalPrice)}
            </span>
            {product.showOriginalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
        ) : (
          <span className="text-lg font-bold">
            {formatCurrency(product.price)}
          </span>
        )}

        <Button
          className="w-full"
          onClick={(event) => {
            stopPropagationIfClickable(event);
            onAddToCart(product);
          }}
        >
          <ShoppingCart className="h-4 w-4" />
          {t('catalog.addButton')}
        </Button>
      </CardContent>
    </Card>
  );
}
