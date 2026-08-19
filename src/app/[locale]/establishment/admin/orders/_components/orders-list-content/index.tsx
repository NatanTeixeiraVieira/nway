'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OrderDetailDialog } from './_shared/order-detail-dialog';
import DeliveredOrdersTab from './delivered-orders-tab';
import { useOrdersList } from './orders-list-content';
import PendingOrdersTab from './pending-orders-tab';

export default function OrdersListContent() {
  const {
    t,
    statuses,
    isLoadingOrderDetail,
    selectedOrder,
    isViewDialogOpen,
    setIsViewDialogOpen,
    handleViewOrder,
    handleChangeStatus,
    isChangingStatus,
    handleFinalizeOrder,
    isFinalizing,
  } = useOrdersList();

  return (
    <div className="space-y-6">
      <Tabs defaultValue="pendentes" className="gap-0">
        <TabsList variant="line">
          <TabsTrigger value="pendentes">{t('list.tabs.pending')}</TabsTrigger>
          <TabsTrigger value="entregues">
            {t('list.tabs.delivered')}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pendentes">
          <PendingOrdersTab
            statuses={statuses}
            isChangingStatus={isChangingStatus}
            onChangeStatus={handleChangeStatus}
            onViewOrder={handleViewOrder}
            t={t}
          />
        </TabsContent>
        <TabsContent value="entregues">
          <DeliveredOrdersTab onViewOrder={handleViewOrder} t={t} />
        </TabsContent>
      </Tabs>

      <OrderDetailDialog
        isOpen={isViewDialogOpen}
        onOpenChange={setIsViewDialogOpen}
        selectedOrder={selectedOrder}
        isLoadingOrderDetail={isLoadingOrderDetail}
        statuses={statuses}
        isChangingStatus={isChangingStatus}
        onChangeStatus={handleChangeStatus}
        isFinalizing={isFinalizing}
        onFinalizeOrder={handleFinalizeOrder}
        t={t}
      />
    </div>
  );
}
