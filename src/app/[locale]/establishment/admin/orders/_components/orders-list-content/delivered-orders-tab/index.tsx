'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Translator } from '@/types/validations';
import { OrdersTable } from '../_shared/orders-table';
import { PaginationFooter } from '../_shared/pagination-footer';
import { useDeliveredOrdersTab } from './delivered-orders-tab';

type Props = {
  onViewOrder: (orderId: string) => void;
  t: Translator;
};

export default function DeliveredOrdersTab({ onViewOrder, t }: Props) {
  const {
    orders,
    isLoadingOrders,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    startIndex,
  } = useDeliveredOrdersTab();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('list.deliveredCardTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        <OrdersTable
          orders={orders}
          statuses={[]}
          isLoading={isLoadingOrders}
          isFinalTab
          onViewOrder={onViewOrder}
          t={t}
        />

        <PaginationFooter
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          startIndex={startIndex}
          onPrev={() => setCurrentPage((page) => Math.max(1, page - 1))}
          onNext={() =>
            setCurrentPage((page) => Math.min(totalPages, page + 1))
          }
          t={t}
        />
      </CardContent>
    </Card>
  );
}
