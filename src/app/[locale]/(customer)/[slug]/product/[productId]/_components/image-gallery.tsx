'use client';

import { cn } from '@/lib/utils';
import { Package } from 'lucide-react';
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
    <div className="space-y-3">
      <button
        type="button"
        className="flex aspect-square w-full items-center justify-center bg-muted"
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
          <Package className="h-16 w-16 text-muted-foreground" />
        )}
      </button>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => openModalAt(index)}
              className={cn(
                'h-16 w-16 shrink-0 overflow-hidden rounded-md border-2',
                index === selectedIndex
                  ? 'border-primary'
                  : 'border-transparent',
              )}
            >
              <Image
                src={image.imageUrl}
                alt={productName}
                width={64}
                height={64}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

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
