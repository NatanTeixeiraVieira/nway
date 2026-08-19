'use client';

import { PageHeading } from '@/components/page-heading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationAdminOrdersConstants } from './_constants/translation';
import OrdersListContent from './_components/orders-list-content';
import OrdersStatusContent from './_components/orders-status-content';

const Pedidos = () => {
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  return (
    <div className="flex flex-col gap-9">
      <PageHeading size="lg" title={t('page.title')} />

      <Tabs defaultValue="pedidos" className="gap-7">
        <TabsList variant="line">
          <TabsTrigger value="pedidos">{t('tabs.list')}</TabsTrigger>
          <TabsTrigger value="status">{t('tabs.status')}</TabsTrigger>
        </TabsList>

        <TabsContent value="status">
          <OrdersStatusContent />
        </TabsContent>

        <TabsContent value="pedidos">
          <OrdersListContent />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Pedidos;
