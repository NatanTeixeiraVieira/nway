import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { LayoutProps } from '@/types/utils';
import { SuperAdminSidebar } from './_components/admin-sidebar';

export default async function SuperAdminEstablishmentsLayout({
  children,
}: LayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <SuperAdminSidebar />
        <main className="bg-surface flex min-w-0 flex-1 flex-col gap-5 px-6 py-6 lg:px-12 lg:py-8">
          <SidebarTrigger className="text-muted-foreground hover:text-foreground -ml-1.5 size-9" />
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
