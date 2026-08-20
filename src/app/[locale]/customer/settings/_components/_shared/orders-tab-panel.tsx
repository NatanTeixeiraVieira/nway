'use client';

import { Icon } from '@/components/icon';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { Translator } from '@/types/validations';
import { Pagination as PaginationType } from '@/types/pagination';
import { CustomerOrderListItem } from '../../_types/customer-order';
import { OrderCard } from './order-card';

type Props = {
  orders: CustomerOrderListItem[];
  meta?: PaginationType<CustomerOrderListItem>['meta'];
  currentPage: number;
  setCurrentPage: (updater: (page: number) => number) => void;
  isLoading: boolean;
  isActive: boolean;
  onCancelOrder?: (order: CustomerOrderListItem) => void;
  t: Translator;
};

export function OrdersTabPanel({
  orders,
  meta,
  currentPage,
  setCurrentPage,
  isLoading,
  isActive,
  onCancelOrder,
  t,
}: Props) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }, (_, index) => (
          <Skeleton key={index} className="h-64 w-full" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
        <Icon name="Package" className="mb-4 h-12 w-12 opacity-50" />
        <p className="text-lg font-medium">
          {isActive
            ? t('orders.emptyStateActive')
            : t('orders.emptyStateHistory')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          isActive={isActive}
          onCancelOrder={onCancelOrder}
          t={t}
        />
      ))}

      {meta && meta.totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationPrevious
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              className={
                currentPage === 1 ? 'pointer-events-none opacity-50' : ''
              }
            />
            {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(
              (pageNumber) => (
                <PaginationItem key={pageNumber}>
                  <PaginationLink
                    onClick={() => setCurrentPage(() => pageNumber)}
                    isActive={currentPage === pageNumber}
                  >
                    {pageNumber}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationNext
              onClick={() =>
                setCurrentPage((page) => Math.min(meta.totalPages, page + 1))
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
