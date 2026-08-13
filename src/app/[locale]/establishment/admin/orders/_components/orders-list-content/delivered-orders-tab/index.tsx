'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Translator } from '@/types/validations';
import { Filter, Search } from 'lucide-react';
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
    searchTerm,
    setSearchTerm,
    deliveryFilter,
    setDeliveryFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    startIndex,
  } = useDeliveredOrdersTab();

  const deliveryFilterLabel = {
    todos: t('list.finalizedFilter.all'),
    entregues: t('list.finalizedFilter.delivered'),
    cancelados: t('list.finalizedFilter.canceled'),
  }[deliveryFilter];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('list.finalizedCardTitle')}</CardTitle>
        <div className="flex gap-4 items-center mt-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t('list.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="w-48">
            <Select
              value={deliveryFilter}
              onValueChange={(value) =>
                setDeliveryFilter(value as typeof deliveryFilter)
              }
            >
              <SelectTrigger>
                <SelectValue>
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span>{deliveryFilterLabel}</span>
                  </div>
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">
                  {t('list.finalizedFilter.all')}
                </SelectItem>
                <SelectItem value="entregues">
                  {t('list.finalizedFilter.delivered')}
                </SelectItem>
                <SelectItem value="cancelados">
                  {t('list.finalizedFilter.canceled')}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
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
