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
    <DataPanel>
      <DataPanelFilters>
        <SearchField
          placeholder={t('list.searchPlaceholder')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Select
          value={deliveryFilter}
          onValueChange={(value) =>
            setDeliveryFilter(value as typeof deliveryFilter)
          }
        >
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue>
              <span>{deliveryFilterLabel}</span>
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
      </DataPanelFilters>

      <DataPanelBody>
        <OrdersTable
          orders={orders}
          statuses={[]}
          isLoading={isLoadingOrders}
          isFinalTab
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
