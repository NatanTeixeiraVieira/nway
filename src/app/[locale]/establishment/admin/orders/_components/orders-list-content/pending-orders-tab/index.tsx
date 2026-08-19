'use client';

import {
  DataPanel,
  DataPanelBody,
  DataPanelFilters,
  DataPanelFooter,
} from '@/components/data-panel';
import { SearchField } from '@/components/search-field';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Translator } from '@/types/validations';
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
    <DataPanel>
      <DataPanelFilters>
        <SearchField
          placeholder={t('list.searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue>
              <span>
                {statusFilter === 'todos'
                  ? t('list.filterAllLabel')
                  : currentStatus?.name}
              </span>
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
                    className="size-[7px] rounded-full"
                    style={{ backgroundColor: status.color }}
                  />
                  <span>{status.name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </DataPanelFilters>

      <DataPanelBody>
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
      </DataPanelBody>

      <DataPanelFooter>
        <PaginationFooter
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          startIndex={startIndex}
          onPrev={() => setCurrentPage((page) => Math.max(1, page - 1))}
          onNext={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          t={t}
        />
      </DataPanelFooter>
    </DataPanel>
  );
}
