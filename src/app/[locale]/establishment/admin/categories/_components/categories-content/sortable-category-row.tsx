'use client';

import { Icon } from '@/components/icon';
import { PositionBadge } from '@/components/position-badge';
import { Button } from '@/components/ui/button';
import { TableCell, TableRow } from '@/components/ui/table';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Category } from '../../_types/category';

type SortableCategoryRowProps = {
  category: Category;
  disabled: boolean;
  isDeleting: boolean;
  manageProductsLabel: string;
  onOpenProductsDialog: (category: Category) => void;
  onEdit: (category: Category) => void;
  onRequestDelete: (category: Category) => void;
};

export default function SortableCategoryRow({
  category,
  disabled,
  isDeleting,
  manageProductsLabel,
  onOpenProductsDialog,
  onEdit,
  onRequestDelete,
}: SortableCategoryRowProps) {
  const { attributes, listeners, transform, transition, isDragging, setNodeRef } =
    useSortable({ id: category.id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : ('auto' as const),
  };

  return (
    <TableRow
      ref={setNodeRef}
      style={style}
      className={isDragging ? 'ring-primary shadow-lg ring-2' : ''}
    >
      <TableCell className="pl-0">
        <div className="flex items-center gap-3">
          {!disabled && (
            <button
              type="button"
              className="text-muted-foreground-soft touch-none cursor-grab active:cursor-grabbing"
              {...attributes}
              {...listeners}
            >
              <Icon name="GripVertical" className="size-4" />
            </button>
          )}
          <PositionBadge position={category.position} />
        </div>
      </TableCell>
      <TableCell className="text-[14.5px] font-medium">
        {category.name}
      </TableCell>
      <TableCell className="pr-0 text-right">
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="xs"
            onClick={() => onOpenProductsDialog(category)}
          >
            <Icon name="List" className="size-3.5 opacity-60" />
            {manageProductsLabel}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(category)}
            disabled={isDeleting}
          >
            <Icon name="Pencil" className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRequestDelete(category)}
            disabled={isDeleting}
          >
            <Icon name="Trash2" className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
