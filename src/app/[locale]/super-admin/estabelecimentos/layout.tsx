import { SidebarProvider } from '@/components/ui/sidebar';
import { LayoutProps } from '@/types/utils';
import { SuperAdminHeader } from './_components/admin-header';
import { SuperAdminSidebar } from './_components/admin-sidebar';

export default async function SuperAdminEstablishmentsLayout({
  children,
}: LayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <SuperAdminSidebar />
        <div className="flex-1 flex flex-col">
          <SuperAdminHeader />
          <main className="flex-1 p-6 bg-muted/30">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
