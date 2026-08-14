'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTranslations } from '@/i18n/get-translations';
import { FileText, Layout } from 'lucide-react';
import { useState } from 'react';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import PageTabContent from '../page-tab-content';
import TemplatesTabContent from '../templates-tab-content';

export default function PagesTabs() {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);
  const [activeTab, setActiveTab] = useState('pages');

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pages">
            <FileText className="w-4 h-4 mr-2" />
            {t('tabs.pages')}
          </TabsTrigger>
          <TabsTrigger value="templates">
            <Layout className="w-4 h-4 mr-2" />
            {t('tabs.templates')}
          </TabsTrigger>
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
