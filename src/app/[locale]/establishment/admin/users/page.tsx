'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetTranslations } from '@/i18n/get-translations';
import { Shield, Users } from 'lucide-react';
import RolesContent from './_components/roles-content';
import UsersContent from './_components/users-content';
import { TranslationAdminUsersConstants } from './_constants/translation';

export default function UsersPage() {
  const t = useGetTranslations(TranslationAdminUsersConstants.pathUsers);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{t('page.title')}</h1>
        <p className="text-muted-foreground">{t('page.description')}</p>
      </div>

      <Tabs defaultValue="roles" className="space-y-6">
        <TabsList>
          <TabsTrigger value="roles" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            {t('tabs.roles')}
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {t('tabs.usuarios')}
          </TabsTrigger>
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
