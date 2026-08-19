'use client';

import { PageHeading } from '@/components/page-heading';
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
    <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-8 py-11">
      <PageHeading title={t('title')} />

      <Tabs defaultValue="active-orders" className="gap-7">
        <TabsList variant="line">
          <TabsTrigger value="active-orders">
            {t('tabs.activeOrders')}{' '}
            <span className="text-muted-foreground-soft font-normal">
              {activeOrders.meta?.totalItems ?? 0}
            </span>
          </TabsTrigger>
          <TabsTrigger value="history">
            {t('tabs.history')}{' '}
            <span className="text-muted-foreground-soft font-normal">
              {historyOrders.meta?.totalItems ?? 0}
            </span>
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
