import { LayoutProps } from '@/types/utils';
import SettingsHeader from './_components/settings-header';

export default function CustomerSettingsLayout({
  children,
}: LayoutProps) {
  return (
    <div className="min-h-screen">
      <SettingsHeader />
      <main>{children}</main>
    </div>
  );
}
