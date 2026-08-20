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
import { Icon } from '@/components/icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import ImageGallery from '../image-gallery';
import QuantitySelector from '../quantity-selector';
import RelatedProductsSection from '../related-products-section';
import ReviewsSection from '../reviews-section';
import RatingBadge from '../../../../_components/rating-badge';
import { formatCurrency } from '@/utils/format-currency';
import { useProductDetail } from './product-detail-content';

type Props = {
  slug: string;
  productId: string;
  isAuthenticated: boolean;
  showRelatedProducts: boolean;
};

export default function ProductDetailContent({
  slug,
  productId,
  isAuthenticated,
  showRelatedProducts,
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
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-8 py-8 lg:grid-cols-[1fr_470px]">
        <Skeleton className="aspect-square w-full rounded-xl" />
        <div className="space-y-5">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-11 w-3/4" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  const category = product.categories[0];

  return (
    <div>
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-12 px-8 py-8 lg:grid-cols-[1fr_470px]">
        <ImageGallery images={product.images} productName={product.name} />

        <div className="flex flex-col gap-5.5">
          <div className="flex flex-col gap-3">
            {category && (
              <div className="flex items-center gap-2.5">
                <span className="eyebrow-rule" />
                <span className="eyebrow-label">{category.name}</span>
              </div>
            )}

            <h1 className="text-[34px] leading-[1.08] font-semibold tracking-[-0.04em]">
              {product.name}
            </h1>

            <RatingBadge
              averageRating={product.averageRating}
              reviewCount={product.reviewCount}
              t={t}
            />
          </div>

          <div className="flex flex-col gap-1.5 border-b pb-5.5">
            {product.discountPercent != null ? (
              <>
                <div className="flex flex-wrap items-end gap-3.5">
                  <span className="text-primary-strong text-[40px] leading-none font-semibold tracking-[-0.04em]">
                    {formatCurrency(product.finalPrice)}
                  </span>
                  {product.showOriginalPrice && (
                    <span className="text-muted-foreground-soft pb-1 text-[15px] line-through">
                      {formatCurrency(product.price)}
                    </span>
                  )}
                  <Badge variant="promo" className="mb-1">
                    {product.discountPercent}% OFF
                  </Badge>
                </div>
                <p className="text-success-foreground text-[13.5px] font-medium">
                  {t('productDetail.savings').replace(
                    '{amount}',
                    formatCurrency(product.price - product.finalPrice),
                  )}
                </p>
              </>
            ) : (
              <span className="text-primary-strong text-[40px] leading-none font-semibold tracking-[-0.04em]">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {product.description && (
            <div className="flex flex-col gap-2.5">
              <h2 className="eyebrow-label">
                {t('productDetail.descriptionTitle')}
              </h2>
              <p className="text-muted-foreground text-[14.5px] leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-end gap-3.5">
            <div className="flex flex-col gap-2">
              <h2 className="eyebrow-label">{t('productDetail.quantity')}</h2>
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
            </div>

            <Button
              size="lg"
              className="h-12 min-w-[200px] flex-1 rounded-lg"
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
              <Icon name="ShoppingCart" className="size-4" />
              {t('productDetail.addToCart')}
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="size-12 rounded-lg"
              aria-label={t('icons.favorites')}
              onClick={() =>
                handleToggleFavorite({
                  ...product,
                  mainImageUrl: product.images[0]?.imageUrl ?? null,
                })
              }
            >
              <Icon
                name="Heart"
                className={cn(
                  'size-[17px]',
                  product.isFavorited
                    ? 'fill-current text-red-500'
                    : 'text-muted-foreground',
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

      {showRelatedProducts && (
        <RelatedProductsSection
          t={t}
          relatedProducts={product.relatedProducts}
          onAddToCart={handleAddToCart}
          onProductClick={handleRelatedProductClick}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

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
