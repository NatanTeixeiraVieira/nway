import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Store } from 'lucide-react';
import Image from 'next/image';
import { EstablishmentPublic, PublishedPage } from '../../_types/customer-storefront';

type Props = {
  slug: string;
  establishment: EstablishmentPublic;
  pages: PublishedPage[];
};

export default function CustomerHeader({ slug, establishment, pages }: Props) {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted">
            {establishment.logoImagePath ? (
              <Image
                src={establishment.logoImagePath}
                alt={establishment.name}
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            ) : (
              <Store className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
          <span className="font-semibold">{establishment.name}</span>
        </div>

        <nav className="flex items-center gap-1">
          <span
            role="button"
            aria-disabled
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              'cursor-not-allowed opacity-60',
            )}
          >
            Produtos
          </span>
          {pages.map((page) => (
            <Link
              key={page.slug}
              href={`/${slug}/${page.slug}`}
              animated={false}
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
            >
              {page.menuLabel}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
