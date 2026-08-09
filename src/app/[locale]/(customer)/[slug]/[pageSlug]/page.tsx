import { Skeleton } from '@/components/ui/skeleton';
import { Suspense } from 'react';
import PublishedPageContent from './_components/published-page-content';

type Params = {
  slug: string;
  pageSlug: string;
};

type Props = {
  params: Promise<Params>;
};

export default async function CustomerStorefrontPage({ params }: Props) {
  const { slug, pageSlug } = await params;

  return (
    <Suspense fallback={<Skeleton className="m-6 h-64 w-full" />}>
      <PublishedPageContent slug={slug} pageSlug={pageSlug} />
    </Suspense>
  );
}
