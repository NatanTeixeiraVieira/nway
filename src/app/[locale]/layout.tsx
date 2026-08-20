import CookieConsent from '@/components/cookie-consent';
import { getTranslations } from '@/i18n/get-translations';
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
  variable: '--font-inter',
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('common.metadata');

  return {
    title: {
      template: t('titleTemplate'),
      default: t('titleDefault'),
    },
    description: t('description'),
  };
}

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
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        <NextIntlClientProvider>
          <Providers>
            {children}
            <CookieConsent />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
