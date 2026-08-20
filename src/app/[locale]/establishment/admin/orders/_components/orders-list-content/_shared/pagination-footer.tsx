'use client';

import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Translator } from '@/types/validations';

type Props = {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  startIndex: number;
  onPrev: () => void;
  onNext: () => void;
  t: Translator;
};

export function PaginationFooter({
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  startIndex,
  onPrev,
  onNext,
  t,
}: Props) {
  if (totalPages <= 1) return null;

  return (
    <>
      <span className="text-muted-foreground-soft text-[13px]">
        {t('list.pagination.showingPrefix')} {startIndex + 1}{' '}
        {t('list.pagination.to')}{' '}
        {Math.min(startIndex + itemsPerPage, totalItems)}{' '}
        {t('list.pagination.of')} {totalItems}
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrev}
          disabled={currentPage === 1}
        >
          <Icon name="ChevronLeft" className="size-3.5" />
          {t('list.pagination.previous')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onNext}
          disabled={currentPage === totalPages}
          className="border-accent-border text-accent-foreground font-semibold"
        >
          {t('list.pagination.next')}
          <Icon name="ChevronRight" className="size-3.5" />
        </Button>
      </div>
    </>
  );
}
