import { routing } from '@/i18n/routing';
import Providers from '@/providers/providers';
import { LayoutProps } from '@/types/utils';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: '%s - NWay',
    default: 'NWay',
  },
  description:
    'NWay é uma plataforma flexível e personalizável que se adapta a diferentes tipos de negócios, oferecendo gestão moderna, fluxos otimizados e ferramentas que facilitam o dia a dia das empresas.',
};

type Params = {
  locale: string;
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<Params>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className={`${inter.className}  antialiased`}>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
