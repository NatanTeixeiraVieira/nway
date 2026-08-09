import { AppError } from '@/errors/app-error';
import { LayoutProps } from '@/types/utils';
import { notFound } from 'next/navigation';
import CustomerHeader from './_components/customer-header';
import { establishmentPublicService } from './_services/establishment-public.service';
import { pagePublicService } from './_services/page-public.service';
import {
  EstablishmentPublic,
  FindPublishedPages,
} from './_types/customer-storefront';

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

export default async function CustomerStorefrontLayout({
  children,
  params,
}: LayoutProps<Params>) {
  const { slug } = await params;
  const { establishment, pages } = await fetchStorefrontData(slug);

  return (
    <div className="min-h-screen">
      <CustomerHeader slug={slug} establishment={establishment} pages={pages.items} />
      <main>{children}</main>
    </div>
  );
}
