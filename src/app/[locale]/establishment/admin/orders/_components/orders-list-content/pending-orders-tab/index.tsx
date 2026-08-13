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
import { Status } from '../../../_types/order';
import { OrdersTable } from '../_shared/orders-table';
import { PaginationFooter } from '../_shared/pagination-footer';
import { usePendingOrdersTab } from './pending-orders-tab';

type Props = {
  statuses: Status[];
  isChangingStatus: boolean;
  onChangeStatus: (orderId: string, statusId: string) => void;
  onViewOrder: (orderId: string) => void;
  t: Translator;
};

export default function PendingOrdersTab({
  statuses,
  isChangingStatus,
  onChangeStatus,
  onViewOrder,
  t,
}: Props) {
  const {
    orders,
    isLoadingOrders,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    startIndex,
  } = usePendingOrdersTab();

  const filterableStatuses = statuses.filter((status) => !status.isFinal);
  const currentStatus = filterableStatuses.find(
    (status) => status.id === statusFilter,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('list.cardTitle')}</CardTitle>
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
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue>
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span>
                      {statusFilter === 'todos'
                        ? t('list.filterAllLabel')
                        : currentStatus?.name}
                    </span>
                  </div>
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">
                  <span>{t('list.filterAllLabel')}</span>
                </SelectItem>
                {filterableStatuses.map((status) => (
                  <SelectItem key={status.id} value={status.id}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: status.color }}
                      />
                      <span>{status.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <OrdersTable
          orders={orders}
          statuses={filterableStatuses}
          isLoading={isLoadingOrders}
          isFinalTab={false}
          isChangingStatus={isChangingStatus}
          onChangeStatus={onChangeStatus}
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
