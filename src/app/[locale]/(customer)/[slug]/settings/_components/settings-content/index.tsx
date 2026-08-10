'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationCustomerSettingsConstants } from '../../_constants/translation';
import AddressesSection from '../addresses-section';
import PersonalDataSection from '../personal-data-section';

export default function SettingsContent() {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
      <h1 className="text-3xl font-bold">{t('title')}</h1>

      <Tabs defaultValue="settings">
        <TabsList className="w-full">
          <TabsTrigger value="active-orders">{t('tabs.activeOrders')}</TabsTrigger>
          <TabsTrigger value="history">{t('tabs.history')}</TabsTrigger>
          <TabsTrigger value="settings">{t('tabs.settings')}</TabsTrigger>
        </TabsList>

        <TabsContent value="active-orders" />
        <TabsContent value="history" />

        <TabsContent value="settings" className="space-y-6">
          <PersonalDataSection />
          <AddressesSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}
