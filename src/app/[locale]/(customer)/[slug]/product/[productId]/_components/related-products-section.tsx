'use client';

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Translator } from '@/types/validations';
import { useEffect, useState } from 'react';
import ProductCard from '../../../_components/catalog-content/product-card';
import { ProductPublicItem } from '../../../_types/product-public';

type Props = {
  t: Translator;
  relatedProducts: ProductPublicItem[];
  onAddToCart: (product: ProductPublicItem) => void;
  onProductClick: (productId: string) => void;
  onToggleFavorite: (product: ProductPublicItem) => void;
};

export default function RelatedProductsSection({
  t,
  relatedProducts,
  onAddToCart,
  onProductClick,
  onToggleFavorite,
}: Props) {
  const [api, setApi] = useState<CarouselApi>();
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    if (!api) return;

    const updateCanScroll = () => {
      setCanScroll(api.canScrollPrev() || api.canScrollNext());
    };

    updateCanScroll();
    api.on('select', updateCanScroll);
    api.on('reInit', updateCanScroll);

    return () => {
      api.off('select', updateCanScroll);
      api.off('reInit', updateCanScroll);
    };
  }, [api]);

  if (relatedProducts.length === 0) return null;

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-6">
      <div>
        <h2 className="text-2xl font-bold">
          {t('productDetail.relatedProductsTitle')}
        </h2>
      </div>

      <Carousel setApi={setApi} opts={{ align: 'start' }}>
        <CarouselContent>
          {relatedProducts.map((product) => (
            <CarouselItem
              key={product.id}
              className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
            >
              <ProductCard
                product={product}
                t={t}
                onAddToCart={onAddToCart}
                onClick={() => onProductClick(product.id)}
                favoriteButton={{
                  icon: 'heart',
                  isFavorited: product.isFavorited,
                  onToggle: onToggleFavorite,
                }}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {canScroll && (
          <>
            <CarouselPrevious />
            <CarouselNext />
          </>
        )}
      </Carousel>
    </div>
  );
}
