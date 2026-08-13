'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useGetTranslations } from '@/i18n/get-translations';
import { ChevronDown, LogOut } from 'lucide-react';
import { TranslationAdminHeaderConstants } from './_constants/translation';
import { useAdminHeader } from './useAdminHeader';

export function DashboardHeader() {
  const t = useGetTranslations(TranslationAdminHeaderConstants.path);
  const { logout, isLoggingOut } = useAdminHeader();

  return (
    <header className="border-b bg-background">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <div className="hidden md:block">
            <h2 className="text-base font-semibold tracking-tight">
              {t('title')}
            </h2>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 rounded-md px-2 h-10"
            >
              <Avatar className="h-7 w-7 rounded-md">
                <AvatarImage src="/avatars/01.png" alt="João Silva" />
                <AvatarFallback className="rounded-md text-xs">
                  JS
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:flex flex-col items-start leading-none">
                <span className="text-sm font-medium">João Silva</span>
                <span className="text-xs text-muted-foreground">
                  joao@minhaloja.com
                </span>
              </div>
              <ChevronDown className="hidden md:block h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal md:hidden">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">João Silva</p>
                <p className="text-xs leading-none text-muted-foreground">
                  joao@minhaloja.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="md:hidden" />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              disabled={isLoggingOut}
              onClick={() => logout()}
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>{t('logoutLabel')}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
