'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AccountSection from '../account-section';
import AddressesSection from '../addresses-section';
import PersonalDataSection from '../personal-data-section';
import { CancelOrderDialog } from '../_shared/cancel-order-dialog';
import { OrdersTabPanel } from '../_shared/orders-tab-panel';
import { useSettingsContent } from './settings-content';

export default function SettingsContent() {
  const {
    t,
    activeOrders,
    historyOrders,
    cancelDialogOrder,
    cancelForm,
    handleOpenCancelDialog,
    handleConfirmCancel,
    resetCancelDialog,
    isCanceling,
  } = useSettingsContent();

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
      <h1 className="text-3xl font-bold">{t('title')}</h1>

      <Tabs defaultValue="active-orders">
        <TabsList className="w-full">
          <TabsTrigger value="active-orders">
            {t('tabs.activeOrders')} ({activeOrders.meta?.totalItems ?? 0})
          </TabsTrigger>
          <TabsTrigger value="history">
            {t('tabs.history')} ({historyOrders.meta?.totalItems ?? 0})
          </TabsTrigger>
          <TabsTrigger value="settings">{t('tabs.settings')}</TabsTrigger>
        </TabsList>

        <TabsContent value="active-orders">
          <OrdersTabPanel
            orders={activeOrders.orders}
            meta={activeOrders.meta}
            currentPage={activeOrders.currentPage}
            setCurrentPage={activeOrders.setCurrentPage}
            isLoading={activeOrders.isLoading}
            isActive
            onCancelOrder={handleOpenCancelDialog}
            t={t}
          />
        </TabsContent>

        <TabsContent value="history">
          <OrdersTabPanel
            orders={historyOrders.orders}
            meta={historyOrders.meta}
            currentPage={historyOrders.currentPage}
            setCurrentPage={historyOrders.setCurrentPage}
            isLoading={historyOrders.isLoading}
            isActive={false}
            t={t}
          />
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <PersonalDataSection />
          <AddressesSection />
          <AccountSection />
        </TabsContent>
      </Tabs>

      <CancelOrderDialog
        order={cancelDialogOrder}
        form={cancelForm}
        onOpenChange={(open) => !open && resetCancelDialog()}
        onSubmit={handleConfirmCancel}
        isSubmitting={isCanceling}
        t={t}
      />
    </div>
  );
}
