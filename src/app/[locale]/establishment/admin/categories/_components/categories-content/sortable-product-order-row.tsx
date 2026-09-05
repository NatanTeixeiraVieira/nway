'use client';

import { Icon } from '@/components/icon';
import { PositionBadge } from '@/components/position-badge';
import { Badge } from '@/components/ui/badge';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Image from 'next/image';
import { formatCurrency } from '@/utils/format-currency';
import { CategoryProducts } from '../../_types/category';

type SortableProductOrderRowProps = {
  produto: CategoryProducts;
  position: number;
  activeLabel: string;
  inactiveLabel: string;
};

export default function SortableProductOrderRow({
  produto,
  position,
  activeLabel,
  inactiveLabel,
}: SortableProductOrderRowProps) {
  const { attributes, listeners, transform, transition, isDragging, setNodeRef } =
    useSortable({ id: produto.id });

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
      className={`flex items-center gap-4 rounded-lg border p-4 transition-shadow hover:bg-secondary/60 ${
        isDragging ? 'ring-primary shadow-lg ring-2' : ''
      }`}
    >
      <button
        type="button"
        className="text-muted-foreground-soft touch-none cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <Icon name="GripVertical" className="size-4 shrink-0" />
      </button>
      <PositionBadge position={position} />
      <div className="size-12 shrink-0 overflow-hidden rounded-md border">
        <Image
          width={48}
          height={48}
          src={produto.mainImageUrl}
          alt={produto.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-[14.5px] font-medium">{produto.name}</h4>
        <p className="text-muted-foreground-soft text-[12.5px]">
          {formatCurrency(produto.price)}
        </p>
      </div>
      <Badge variant={produto.active ? 'success' : 'neutral'} className="shrink-0">
        {produto.active ? activeLabel : inactiveLabel}
      </Badge>
    </div>
  );
}
