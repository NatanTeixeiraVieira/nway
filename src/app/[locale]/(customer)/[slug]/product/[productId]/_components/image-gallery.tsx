'use client';

import { Icon } from '@/components/icon';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useState } from 'react';
import { ProductDetailImage } from '../_types/product-detail';
import ImageGalleryModal from './image-gallery-modal';

type Props = {
  images: ProductDetailImage[];
  productName: string;
};

export default function ImageGallery({ images, productName }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const openModalAt = (index: number) => {
    setSelectedIndex(index);
    setModalOpen(true);
  };

  const mainImage = images[selectedIndex];

  return (
    <div className="flex gap-3.5">
      {images.length > 1 && (
        <div className="flex shrink-0 flex-row gap-2.5 overflow-x-auto sm:flex-col sm:overflow-visible">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => openModalAt(index)}
              className={cn(
                'size-[76px] shrink-0 overflow-hidden rounded-md border-2 transition-colors',
                index === selectedIndex ? 'border-primary' : 'border-border',
              )}
            >
              <Image
                src={image.imageUrl}
                alt={productName}
                width={76}
                height={76}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        className="bg-muted flex aspect-square w-full flex-1 items-center justify-center overflow-hidden rounded-xl border"
        onClick={() => mainImage && openModalAt(selectedIndex)}
      >
        {mainImage ? (
          <Image
            src={mainImage.imageUrl}
            alt={productName}
            width={600}
            height={600}
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon name="Package" className="text-muted-foreground size-16 opacity-60" />
        )}
      </button>

      {images.length > 0 && (
        <ImageGalleryModal
          images={images}
          startIndex={selectedIndex}
          productName={productName}
          open={modalOpen}
          onOpenChange={setModalOpen}
        />
      )}
    </div>
  );
}
