import { AppError } from '@/errors/app-error';
import { LayoutProps } from '@/types/utils';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CustomerHeader from './_components/customer-header';
import { establishmentPublicService } from './_services/establishment-public.service';
import { pagePublicService } from './_services/page-public.service';
import {
  EstablishmentPublic,
  FindPublishedPages,
} from './_types/customer-storefront';
import { buildThemeCss, googleFontHref } from './_utils/storefront-theme';

type Params = {
  slug: string;
};

async function fetchStorefrontData(
  slug: string,
): Promise<{ establishment: EstablishmentPublic; pages: FindPublishedPages }> {
  try {
    const { data: establishment } =
      await establishmentPublicService.findBySlug(slug);
    const { data: pages } =
      await pagePublicService.findPublishedPages(establishment.id);

    return { establishment, pages };
  } catch (error) {
    if (error instanceof AppError && error.statusCode === 404) {
      notFound();
    }

    throw error;
  }
}

export async function generateMetadata({
  params,
}: LayoutProps<Params>): Promise<Metadata> {
  const { slug } = await params;

  try {
    const { data: establishment } =
      await establishmentPublicService.findBySlug(slug);

    return {
      title: establishment.name,
      description: establishment.description ?? undefined,
      icons: establishment.faviconImagePath
        ? { icon: establishment.faviconImagePath }
        : undefined,
    };
  } catch {
    return {};
  }
}

export default async function CustomerStorefrontLayout({
  children,
  params,
}: LayoutProps<Params>) {
  const { slug } = await params;
  const { establishment, pages } = await fetchStorefrontData(slug);

  const { theme } = establishment;
  const themeCss = theme ? buildThemeCss(theme) : '';
  const fontHref = theme ? googleFontHref(theme.fontName) : null;

  return (
    <>
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      {themeCss && <style>{themeCss}</style>}

      <div
        data-storefront-theme={theme ? '' : undefined}
        className="bg-background text-foreground min-h-screen"
      >
        <CustomerHeader
          slug={slug}
          establishment={establishment}
          pages={pages.items}
        />
        <main>{children}</main>
      </div>
    </>
  );
}
