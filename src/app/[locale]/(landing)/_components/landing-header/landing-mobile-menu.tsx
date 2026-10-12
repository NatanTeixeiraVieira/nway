'use client';

import { Icon } from '@/components/icon';
import Link from '@/components/link';
import Logo from '@/components/logo';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { LandingNavItems } from '../../_constants/sections';
import { TranslationLandingConstants } from '../../_constants/translation';

export default function LandingMobileMenu() {
  const t = useGetTranslations(TranslationLandingConstants.path);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('header.menu')}
          className="lg:hidden"
        >
          <Icon name="Menu" className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="bg-card gap-0">
        <SheetHeader className="border-b px-5 py-5">
          <SheetTitle className="sr-only">{t('header.menuTitle')}</SheetTitle>
          <Logo />
        </SheetHeader>

        <nav className="flex flex-col px-3 py-4">
          {LandingNavItems.map(({ key, href }) => (
            <SheetClose asChild key={key}>
              <a
                href={href}
                className="hover:bg-secondary rounded-md px-3 py-3 text-[15px] font-medium transition-colors"
              >
                {t(`header.nav.${key}`)}
              </a>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2.5 border-t p-5">
          <Link
            href="/establishment/register/address"
            animated={false}
            className={cn(
              buttonVariants({ size: 'lg' }),
              'font-semibold opacity-100',
            )}
          >
            {t('header.register')}
          </Link>
          <Link
            href="/establishment/login"
            animated={false}
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'text-foreground opacity-100',
            )}
          >
            {t('header.login')}
          </Link>
          <Link
            href="/customer/login"
            animated={false}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'lg' }),
              'text-foreground opacity-100',
            )}
          >
            {t('header.customerLogin')}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
