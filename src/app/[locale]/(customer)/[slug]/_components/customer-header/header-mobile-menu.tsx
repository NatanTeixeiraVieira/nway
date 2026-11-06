'use client';

import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { PublishedPage } from '../../_types/customer-storefront';

type Props = {
  slug: string;
  establishmentName: string;
  pages: PublishedPage[];
};

export default function HeaderMobileMenu({
  slug,
  establishmentName,
  pages,
}: Props) {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);

  const links = [
    { href: `/${slug}`, label: t('catalog.title') },
    ...pages.map((page) => ({
      href: `/${slug}/${page.slug}`,
      label: page.menuLabel,
    })),
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 lg:hidden"
          aria-label={t('navigation.open')}
        >
          <Icon name="Menu" className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{establishmentName}</SheetTitle>
          <SheetDescription>{t('navigation.description')}</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {links.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                animated={false}
                className="text-foreground hover:bg-muted rounded-md px-3 py-2.5 text-[15px] opacity-100"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
