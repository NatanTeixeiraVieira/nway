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
import { usePathname } from '@/i18n/navigation';
import {
  Clock,
  FileText,
  FolderOpen,
  Image,
  Package,
  Palette,
  Percent,
  Settings,
  ShoppingCart,
  Star,
  Store,
  Truck,
  Users,
} from 'lucide-react';

const mainItems = [
  { title: 'Produtos', url: '/establishment/admin/products', icon: Package },
  {
    title: 'Categorias',
    url: '/establishment/admin/categories',
    icon: FolderOpen,
  },
  { title: 'Pedidos', url: '/establishment/admin/pedidos', icon: ShoppingCart },
  { title: 'Avaliações', url: '/establishment/admin/avaliacoes', icon: Star },
  // { title: 'Estoque', url: '/establishment/admin/estoque', icon: Archive },
];

const marketingItems = [
  { title: 'Banners', url: '/establishment/admin/banners', icon: Image },
  { title: 'Promoções', url: '/establishment/admin/promocoes', icon: Percent },
  { title: 'Páginas', url: '/establishment/admin/paginas', icon: FileText },
];

const configItems = [
  {
    title: 'Personalização',
    url: '/establishment/admin/personalizacao',
    icon: Palette,
  },
  { title: 'Horários', url: '/establishment/admin/horarios', icon: Clock },
  { title: 'Frete', url: '/establishment/admin/frete', icon: Truck },
  {
    title: 'Configurações',
    url: '/establishment/admin/configuracoes',
    icon: Settings,
  },
  // {
  //   title: 'Relatórios',
  //   url: '/establishment/admin/relatorios',
  //   icon: BarChart3,
  // },
  { title: 'Usuários', url: '/establishment/admin/usuarios', icon: Users },
];

export function DashboardSidebar() {
  const { open } = useSidebar();
  const pathname = usePathname();
  const collapsed = !open;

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
          <SidebarGroupLabel>Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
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
          <SidebarGroupLabel>Marketing</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {marketingItems.map((item) => (
                <SidebarMenuItem key={item.title}>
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
          <SidebarGroupLabel>Configuração</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {configItems.map((item) => (
                <SidebarMenuItem key={item.title}>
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
