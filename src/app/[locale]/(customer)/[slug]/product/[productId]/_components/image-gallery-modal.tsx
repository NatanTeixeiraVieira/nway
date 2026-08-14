'use client';

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ProductDetailImage } from '../_types/product-detail';

type Props = {
  images: ProductDetailImage[];
  startIndex: number;
  productName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ImageGalleryModal({
  images,
  startIndex,
  productName,
  open,
  onOpenChange,
}: Props) {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api || !open) return;
    api.scrollTo(startIndex, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogTitle className="sr-only">{productName}</DialogTitle>

        <Carousel setApi={setApi} opts={{ startIndex }}>
          <CarouselContent>
            {images.map((image) => (
              <CarouselItem key={image.id}>
                <div className="flex aspect-square items-center justify-center bg-muted">
                  <Image
                    src={image.imageUrl}
                    alt={productName}
                    width={800}
                    height={800}
                    className="h-full w-full object-contain"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </DialogContent>
    </Dialog>
  );
}
