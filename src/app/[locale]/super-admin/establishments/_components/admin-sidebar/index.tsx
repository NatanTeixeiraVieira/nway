'use client';

import { Icon } from '@/components/icon';
import Link from '@/components/link';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname } from '@/i18n/navigation';
import { TranslationSuperAdminSidebarConstants } from './_constants/translation';
import { useSuperAdminUser } from './use-super-admin-user';

export function SuperAdminSidebar() {
  const t = useGetTranslations(TranslationSuperAdminSidebarConstants.path);
  const pathname = usePathname();
  const { logout, isLoggingOut } = useSuperAdminUser();

  const menuItems = [
    {
      title: t('menu.establishments'),
      url: '/super-admin/establishments',
    },
  ];

  return (
    <Sidebar collapsible="offcanvas" className="border-0">
      <SidebarHeader className="gap-0 p-0">
        <div className="flex items-center gap-3 px-6 pt-7 pb-8">
          <Logo inverted />

          {/* <BrandMark inverted className="size-[30px] rounded-md" />
          <div className="flex flex-col gap-0.5">
            <span className="text-lg leading-none font-bold tracking-[-0.03em]">
              {t('title')}
            </span>
            <span className="text-brand-muted text-xs">{t('subtitle')}</span>
          </div> */}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3">
        <SidebarMenu className="gap-0.5">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.url}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                className="text-sidebar-foreground hover:bg-sidebar-accent/15 hover:text-sidebar-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground h-10 rounded-md px-3.5 text-sm data-[active=true]:font-semibold"
              >
                <Link
                  href={item.url}
                  animated={false}
                  className="text-inherit opacity-100"
                >
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-sidebar-border mt-auto border-t p-0">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="text-sidebar-foreground hover:bg-sidebar-accent/15 hover:text-sidebar-foreground h-auto w-full justify-start gap-2.5 rounded-none px-5 py-4"
            >
              <div className="bg-brand-accent flex size-8 shrink-0 items-center justify-center rounded-md text-[12.5px] font-semibold text-white">
                SA
              </div>
              <span className="text-[13.5px] font-medium">{t('title')}</span>
              <Icon
                name="ChevronsUpDown"
                className="text-brand-muted ml-auto size-3.5"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-56"
            align="end"
            side="top"
            forceMount
          >
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              disabled={isLoggingOut}
              onClick={() => logout()}
            >
              <Icon name="LogOut" className="mr-2 h-4 w-4" />
              <span>{t('logoutLabel')}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
