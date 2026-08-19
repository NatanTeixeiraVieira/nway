import { LayoutProps } from '@/types/utils';
import CustomerTopHeader from '../_components/customer-top-header';

export default function CustomerEstablishmentsLayout({
  children,
}: LayoutProps) {
  return (
    <div className="min-h-screen">
      <CustomerTopHeader />
      <main>{children}</main>
    </div>
  );
}
