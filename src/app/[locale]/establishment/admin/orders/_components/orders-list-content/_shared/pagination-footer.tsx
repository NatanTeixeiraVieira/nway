'use client';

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
    <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
      <span>
        {t('list.pagination.showingPrefix')} {startIndex + 1}{' '}
        {t('list.pagination.to')}{' '}
        {Math.min(startIndex + itemsPerPage, totalItems)}{' '}
        {t('list.pagination.of')} {totalItems}
      </span>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrev}
          disabled={currentPage === 1}
        >
          {t('list.pagination.previous')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onNext}
          disabled={currentPage === totalPages}
        >
          {t('list.pagination.next')}
        </Button>
      </div>
    </div>
  );
}
