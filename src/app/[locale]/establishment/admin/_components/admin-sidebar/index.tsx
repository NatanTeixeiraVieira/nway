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
import { Skeleton } from '@/components/ui/skeleton';
import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname } from '@/i18n/navigation';
import { TranslationAdminSidebarConstants } from './_constants/translation';
import { getInitials } from './get-initials';
import { useAdminUser } from './use-admin-user';

export function DashboardSidebar() {
  const t = useGetTranslations(TranslationAdminSidebarConstants.path);
  const pathname = usePathname();
  const { user, isLoading, logout, isLoggingOut } = useAdminUser();

  const menuItems = [
    { title: t('menu.products'), url: '/establishment/admin/products' },
    { title: t('menu.categories'), url: '/establishment/admin/categories' },
    { title: t('menu.orders'), url: '/establishment/admin/orders' },
    {
      title: t('menu.paymentMethods'),
      url: '/establishment/admin/payment-methods',
    },
    { title: t('menu.pages'), url: '/establishment/admin/pages' },
    {
      title: t('menu.personalization'),
      url: '/establishment/admin/personalization',
    },
    {
      title: t('menu.openingHourss'),
      url: '/establishment/admin/opening-hour',
    },
    {
      title: t('menu.deliveryPrice'),
      url: '/establishment/admin/delivery-price',
    },
    { title: t('menu.settings'), url: '/establishment/admin/settings' },
    { title: t('menu.users'), url: '/establishment/admin/users' },
  ];

  return (
    <Sidebar collapsible="offcanvas" className="border-0">
      <SidebarHeader className="gap-0 p-0">
        <div className="flex flex-col items-start gap-3 px-6 pt-7 pb-8">
          <Logo inverted />
          {isLoading ? (
            <Skeleton className="h-4 w-32" />
          ) : (
            user?.establishmentName && (
              <span
                className="text-sidebar-foreground w-full truncate text-sm font-medium"
                title={user.establishmentName}
              >
                {user.establishmentName}
              </span>
            )
          )}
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
              {isLoading || !user ? (
                <>
                  <Skeleton className="size-8 shrink-0 rounded-md" />
                  <div className="flex flex-col items-start gap-1.5">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-brand-accent flex size-8 shrink-0 items-center justify-center rounded-md text-[12.5px] font-semibold text-white">
                    {getInitials(user.name)}
                  </div>
                  <div className="flex min-w-0 flex-col items-start leading-tight">
                    <span className="max-w-[140px] truncate text-[13.5px] font-medium">
                      {user.name}
                    </span>
                    <span className="text-brand-muted max-w-[140px] truncate text-xs">
                      {user.email}
                    </span>
                  </div>
                </>
              )}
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
