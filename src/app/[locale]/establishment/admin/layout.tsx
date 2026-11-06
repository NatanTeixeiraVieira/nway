import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { LayoutProps } from '@/types/utils';
import { DashboardSidebar } from './_components/admin-sidebar';
import { OrderNotifications } from './_components/order-notifications';

export default async function AdminLayout({ children }: LayoutProps) {
  return (
    <SidebarProvider>
      <OrderNotifications />
      <div className="flex min-h-screen w-full">
        <DashboardSidebar />
        <main className="bg-surface flex min-w-0 flex-1 flex-col gap-5 px-6 py-6 lg:px-12 lg:py-8">
          {/* The trigger lives here, not inside the sidebar: once the sidebar
              slides fully off-screen there is nothing left to click on. */}
          <SidebarTrigger className="text-muted-foreground hover:text-foreground -ml-1.5 size-9" />
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
