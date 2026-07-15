'use client';

import Link from '@/components/link';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname } from '@/i18n/navigation';
import {
  Clock,
  CreditCard,
  FileText,
  FolderOpen,
  Package,
  Palette,
  Settings,
  ShoppingCart,
  Store,
  Truck,
  Users,
} from 'lucide-react';
import { TranslationAdminSidebarConstants } from './_constants/translation';

export function DashboardSidebar() {
  const t = useGetTranslations(TranslationAdminSidebarConstants.path);
  const { open } = useSidebar();
  const pathname = usePathname();
  const collapsed = !open;

  const mainItems = [
    {
      title: t('menu.products'),
      url: '/establishment/admin/products',
      icon: Package,
    },
    {
      title: t('menu.categories'),
      url: '/establishment/admin/categories',
      icon: FolderOpen,
    },
    {
      title: t('menu.orders'),
      url: '/establishment/admin/orders',
      icon: ShoppingCart,
    },
    {
      title: t('menu.paymentMethods'),
      url: '/establishment/admin/payment-methods',
      icon: CreditCard,
    },
    // {
    //   title: t('menu.reviews'),
    //   url: '/establishment/admin/avaliacoes',
    //   icon: Star,
    // },
  ];

  const marketingItems = [
    // {
    //   title: t('menu.banners'),
    //   url: '/establishment/admin/banners',
    //   icon: Image,
    // },
    // {
    //   title: t('menu.promotions'),
    //   url: '/establishment/admin/promotions',
    //   icon: Percent,
    // },
    {
      title: t('menu.pages'),
      url: '/establishment/admin/pages',
      icon: FileText,
    },
  ];

  const configItems = [
    {
      title: t('menu.personalization'),
      url: '/establishment/admin/personalization',
      icon: Palette,
    },
    {
      title: t('menu.businessHours'),
      url: '/establishment/admin/business-hours',
      icon: Clock,
    },
    {
      title: t('menu.deliveryPrice'),
      url: '/establishment/admin/delivery-price',
      icon: Truck,
    },
    {
      title: t('menu.settings'),
      url: '/establishment/admin/settings',
      icon: Settings,
    },
    {
      title: t('menu.users'),
      url: '/establishment/admin/users',
      icon: Users,
    },
  ];

  const isActive = (path: string) => pathname === path;

  const getNavClass = (path: string) =>
    isActive(path)
      ? 'bg-primary/10 text-primary border-r-2 border-primary'
      : 'hover:bg-muted/50';

  return (
    <Sidebar className={collapsed ? 'w-14' : 'w-64'}>
      <SidebarContent>
        <div className="p-6 border-b">
          <div className="flex items-center space-x-2">
            <div className="bg-primary rounded-lg p-2">
              <Store className="h-6 w-6 text-white" />
            </div>
            {!collapsed && (
              <h1 className="text-xl font-bold text-primary">NWay</h1>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>{t('sections.main')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className={getNavClass(item.url)}>
                      <item.icon className="mr-3 h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t('sections.marketing')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {marketingItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className={getNavClass(item.url)}>
                      <item.icon className="mr-3 h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>{t('sections.settings')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {configItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className={getNavClass(item.url)}>
                      <item.icon className="mr-3 h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
