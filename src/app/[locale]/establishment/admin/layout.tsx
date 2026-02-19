import { SidebarProvider } from '@/components/ui/sidebar';
import { LayoutProps } from '@/types/utils';
import { DashboardHeader } from './_components/admin-header';
import { DashboardSidebar } from './_components/admin-sidebar';

export default async function AdminCategoriesLayout({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col">
          <DashboardHeader />
          <main className="flex-1 p-6 bg-muted/30">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
