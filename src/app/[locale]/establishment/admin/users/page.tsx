'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeading } from '@/components/page-heading';
import { useGetTranslations } from '@/i18n/get-translations';
import RolesContent from './_components/roles-content';
import UsersContent from './_components/users-content';
import { TranslationAdminUsersConstants } from './_constants/translation';

export default function UsersPage() {
  const t = useGetTranslations(TranslationAdminUsersConstants.pathUsers);

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        title={t('page.title')}
        description={t('page.description')}
      />

      <Tabs defaultValue="roles" className="gap-7">
        <TabsList variant="line">
          <TabsTrigger value="roles">{t('tabs.roles')}</TabsTrigger>
          <TabsTrigger value="users">{t('tabs.usuarios')}</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-6">
          <RolesContent />
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <UsersContent />
        </TabsContent>
      </Tabs>
    </div>
  );
}
