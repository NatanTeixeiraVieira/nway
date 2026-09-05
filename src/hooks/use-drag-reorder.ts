import {
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';

type UseDragReorderOptions<T> = {
  items: T[];
  getId: (item: T) => string;
  onReorder: (oldIndex: number, newIndex: number) => void;
  disabled?: boolean;
};

export const useDragReorder = <T>({
  items,
  getId,
  onReorder,
  disabled,
}: UseDragReorderOptions<T>) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  const reorderIfNeeded = (event: DragOverEvent | DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((item) => getId(item) === active.id);
    const newIndex = items.findIndex((item) => getId(item) === over.id);
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;

    onReorder(oldIndex, newIndex);
  };

  const handleDragStart = (event: DragStartEvent) => {
    if (disabled) return;
    setActiveId(String(event.active.id));
  };

  const handleDragOver = (event: DragOverEvent) => {
    if (disabled) return;
    reorderIfNeeded(event);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (!disabled) reorderIfNeeded(event);
    setActiveId(null);
  };

  return {
    activeId,
    sensors,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  };
};
