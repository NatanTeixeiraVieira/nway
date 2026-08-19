'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTranslations } from '@/i18n/get-translations';
import { useState } from 'react';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import PageTabContent from '../page-tab-content';
import TemplatesTabContent from '../templates-tab-content';

export default function PagesTabs() {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);
  const [activeTab, setActiveTab] = useState('pages');

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="gap-7">
        <TabsList variant="line">
          <TabsTrigger value="pages">{t('tabs.pages')}</TabsTrigger>
          <TabsTrigger value="templates">{t('tabs.templates')}</TabsTrigger>
        </TabsList>
        <TabsContent value="pages">
          <PageTabContent />
        </TabsContent>
        <TabsContent value="templates">
          <TemplatesTabContent />
        </TabsContent>
      </Tabs>
    </>
  );
}
