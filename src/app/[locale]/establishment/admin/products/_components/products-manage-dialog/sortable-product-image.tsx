'use client';

import { Icon } from '@/components/icon';
import { PositionBadge } from '@/components/position-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Image from 'next/image';

type SortableProductImageProps = {
  id: string;
  index: number;
  isPrimary: boolean;
  primaryLabel: string;
  dragLabel: string;
  removeLabel: string;
  onRemove: () => void;
  disabled?: boolean;
};

export default function SortableProductImage({
  id,
  index,
  isPrimary,
  primaryLabel,
  dragLabel,
  removeLabel,
  onRemove,
  disabled,
}: SortableProductImageProps) {
  const { attributes, listeners, transform, transition, isDragging, setNodeRef } =
    useSortable({ id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : ('auto' as const),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group rounded-lg ${isDragging ? 'ring-primary shadow-lg ring-2' : ''}`}
    >
      <div className="aspect-square rounded-lg overflow-hidden bg-muted">
        <Image
          width={100}
          height={100}
          src={id}
          alt={`Produto ${index + 1}`}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
        <button
          type="button"
          className="touch-none cursor-grab active:cursor-grabbing rounded-md bg-secondary p-2 text-secondary-foreground hover:bg-secondary/80"
          aria-label={dragLabel}
          {...attributes}
          {...listeners}
        >
          <Icon name="GripVertical" className="w-4 h-4" />
        </button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <Icon name="X" className="w-4 h-4" />
        </Button>
      </div>
      <div className="absolute top-2 left-2">
        <PositionBadge position={index + 1} />
      </div>
      {isPrimary && (
        <Badge className="absolute top-2 right-2" variant="secondary">
          {primaryLabel}
        </Badge>
      )}
    </div>
  );
}
