'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Layout, Settings } from 'lucide-react';
import { useState } from 'react';
import PageTabContent from '../page-tab-content';

export default function PagesTabs() {
  const [activeTab, setActiveTab] = useState('pages');

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pages">
            <FileText className="w-4 h-4 mr-2" />
            Páginas
          </TabsTrigger>
          <TabsTrigger value="templates">
            <Layout className="w-4 h-4 mr-2" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="footer">
            <Settings className="w-4 h-4 mr-2" />
            Rodapé
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pages">
          {/* <Link target="_blank" href="pages/editor" className="opacity-100"> */}
          <PageTabContent pagesNumber={0} />
          {/* <Button disabled={pages.length >= MAX_PAGES}>
            <Plus className="w-4 h-4 mr-2" />
            Criar Página
          </Button> */}
          {/* </Link> */}
        </TabsContent>
        <TabsContent value="templates">
          <div className="grid gap-4">
            Templates
            {/* {pageTemplates.map((t) => (
              <Card key={t.id}>
                <CardHeader>
                  <CardTitle>{t.name}</CardTitle>
                  <CardDescription>{t.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => createFromTemplate(t.id)}
                    disabled={pages.length >= MAX_PAGES}
                  >
                    Usar Template
                  </Button>
                </CardContent>
              </Card>
            ))} */}
          </div>
        </TabsContent>
        <TabsContent value="footer">
          <Card>
            <CardContent className="pt-6">Configuração do rodapé</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
