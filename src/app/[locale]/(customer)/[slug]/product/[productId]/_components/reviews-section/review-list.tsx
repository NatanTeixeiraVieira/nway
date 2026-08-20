'use client';

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { Pagination as PaginationType } from '@/types/pagination';
import { Icon } from '@/components/icon';
import { Translator } from '@/types/validations';
import { ProductReviewListItem } from '../../_types/product-review';

type Props = {
  t: Translator;
  items: ProductReviewListItem[];
  meta?: PaginationType<ProductReviewListItem>['meta'];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  isLoading: boolean;
};

const formatDate = (value: string) => new Date(value).toLocaleDateString('pt-BR');

export default function ReviewList({
  t,
  items,
  meta,
  currentPage,
  setCurrentPage,
  isLoading,
}: Props) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }, (_, index) => (
          <Skeleton key={index} className="h-20 w-full" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        {t('productDetail.reviews.emptyState')}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="space-y-1 rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <p className="font-medium">{item.customerName}</p>
            <div className="flex">
              {Array.from({ length: 5 }, (_, index) => (
                <Icon
                  name="Star"
                  key={index}
                  className={
                    index < item.rating
                      ? 'h-4 w-4 fill-yellow-400 text-yellow-400'
                      : 'h-4 w-4 text-muted-foreground'
                  }
                />
              ))}
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {formatDate(item.createdAt)}
          </p>
        </div>
      ))}

      {meta && meta.totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationPrevious
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className={
                currentPage === 1 ? 'pointer-events-none opacity-50' : ''
              }
            />
            {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(
              (pageNumber) => (
                <PaginationItem key={pageNumber}>
                  <PaginationLink
                    onClick={() => setCurrentPage(pageNumber)}
                    isActive={currentPage === pageNumber}
                  >
                    {pageNumber}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationNext
              onClick={() =>
                setCurrentPage(Math.min(meta.totalPages, currentPage + 1))
              }
              className={
                currentPage === meta.totalPages
                  ? 'pointer-events-none opacity-50'
                  : ''
              }
            />
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
