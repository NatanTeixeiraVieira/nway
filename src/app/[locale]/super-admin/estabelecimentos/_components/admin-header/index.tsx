'use client';

import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useGetTranslations } from '@/i18n/get-translations';
import { LogOut } from 'lucide-react';
import { TranslationSuperAdminHeaderConstants } from './_constants/translation';
import { useSuperAdminHeader } from './useSuperAdminHeader';

export function SuperAdminHeader() {
  const t = useGetTranslations(TranslationSuperAdminHeaderConstants.path);
  const { logout, isLoggingOut } = useSuperAdminHeader();

  return (
    <header className="border-b bg-background">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <h2 className="text-base font-semibold tracking-tight">
            {t('title')}
          </h2>
        </div>

        <Button
          variant="ghost"
          className="text-destructive hover:text-destructive"
          disabled={isLoggingOut}
          onClick={() => logout()}
        >
          <LogOut className="mr-2 h-4 w-4" />
          {t('logoutLabel')}
        </Button>
      </div>
    </header>
  );
}
