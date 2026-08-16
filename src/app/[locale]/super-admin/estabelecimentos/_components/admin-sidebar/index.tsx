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
import { Shield, Store } from 'lucide-react';
import { TranslationSuperAdminSidebarConstants } from './_constants/translation';

export function SuperAdminSidebar() {
  const t = useGetTranslations(TranslationSuperAdminSidebarConstants.path);
  const { open } = useSidebar();
  const pathname = usePathname();
  const collapsed = !open;

  const mainItems = [
    {
      title: t('menu.establishments'),
      url: '/super-admin/estabelecimentos',
      icon: Store,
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
        <div className="px-6 py-3">
          <div className="flex items-center space-x-2">
            <div className="bg-primary rounded-lg p-2">
              <Shield className="h-6 w-6 text-white" />
            </div>
            {!collapsed && (
              <div>
                <h1 className="text-xl font-bold text-primary">
                  {t('title')}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {t('subtitle')}
                </p>
              </div>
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
      </SidebarContent>
    </Sidebar>
  );
}
