'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Heart, ShoppingCart } from 'lucide-react';
import ImageGallery from '../image-gallery';
import QuantitySelector from '../quantity-selector';
import RelatedProductsSection from '../related-products-section';
import ReviewsSection from '../reviews-section';
import RatingBadge from '../../../../_components/rating-badge';
import { formatCurrency } from '../../../../_utils/format-currency';
import { useProductDetail } from './product-detail-content';

type Props = {
  slug: string;
  productId: string;
  isAuthenticated: boolean;
};

export default function ProductDetailContent({
  slug,
  productId,
  isAuthenticated,
}: Props) {
  const {
    t,
    product,
    isLoading,
    quantity,
    setQuantity,
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
    handleRelatedProductClick,
    handleToggleFavorite,
  } = useProductDetail({ slug, productId });

  if (isLoading || !product) {
    return (
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 p-6 md:grid-cols-2">
        <Skeleton className="aspect-square w-full" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  const category = product.categories[0];

  return (
    <div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 p-6 md:grid-cols-2">
        <ImageGallery images={product.images} productName={product.name} />

        <div className="space-y-4">
          {category && <Badge variant="secondary">{category.name}</Badge>}

          <h1 className="text-3xl font-bold">{product.name}</h1>

          <RatingBadge
            averageRating={product.averageRating}
            reviewCount={product.reviewCount}
            t={t}
          />

          <div className="space-y-1 border-b pb-4">
            {product.discountPercent != null ? (
              <>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">
                    {formatCurrency(product.finalPrice)}
                  </span>
                  {product.showOriginalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      {formatCurrency(product.price)}
                    </span>
                  )}
                  <Badge className="bg-red-600 text-white hover:bg-red-600">
                    {product.discountPercent}% OFF
                  </Badge>
                </div>
                <p className="text-sm font-medium text-green-600">
                  {t('productDetail.savings').replace(
                    '{amount}',
                    formatCurrency(product.price - product.finalPrice),
                  )}
                </p>
              </>
            ) : (
              <span className="text-3xl font-bold">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {product.description && (
            <div className="space-y-2">
              <h2 className="font-semibold">
                {t('productDetail.descriptionTitle')}
              </h2>
              <p className="text-muted-foreground">{product.description}</p>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="font-semibold">{t('productDetail.quantity')}</h2>
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
          </div>

          <div className="flex gap-2">
            <Button
              className="flex-1"
              onClick={() =>
                handleAddToCart(
                  {
                    ...product,
                    mainImageUrl: product.images[0]?.imageUrl ?? null,
                  },
                  quantity,
                )
              }
            >
              <ShoppingCart className="h-4 w-4" />
              {t('productDetail.addToCart')}
            </Button>

            <Button
              variant="outline"
              size="icon"
              aria-label={t('icons.favorites')}
              onClick={() =>
                handleToggleFavorite({
                  ...product,
                  mainImageUrl: product.images[0]?.imageUrl ?? null,
                })
              }
            >
              <Heart
                className={cn(
                  'h-4 w-4',
                  product.isFavorited && 'fill-current text-red-500',
                )}
              />
            </Button>
          </div>
        </div>
      </div>

      <ReviewsSection
        t={t}
        productId={productId}
        canBeReviewed={product.canBeReviewed}
        isAuthenticated={isAuthenticated}
      />

      <RelatedProductsSection
        t={t}
        relatedProducts={product.relatedProducts}
        onAddToCart={handleAddToCart}
        onProductClick={handleRelatedProductClick}
        onToggleFavorite={handleToggleFavorite}
      />

      <AlertDialog
        open={conflictProduct !== null}
        onOpenChange={(open) => !open && setConflictProduct(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('catalog.replaceCartTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('catalog.replaceCartDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t('catalog.replaceCartCancel')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReplace}>
              {t('catalog.replaceCartConfirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
