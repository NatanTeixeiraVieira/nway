'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationAdminOrdersConstants } from './_constants/translation';
import OrdersListContent from './_components/orders-list-content';
import OrdersStatusContent from './_components/orders-status-content';

const Pedidos = () => {
  const t = useGetTranslations(TranslationAdminOrdersConstants.path);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t('page.title')}</h1>
      </div>

      <Tabs defaultValue="pedidos" className="space-y-6">
        <TabsList>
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
