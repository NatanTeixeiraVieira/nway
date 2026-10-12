import Link from '@/components/link';
import Logo from '@/components/logo';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { LandingNavItems } from '../../_constants/sections';
import LandingMobileMenu from './landing-mobile-menu';

type Props = {
  t: Translator;
};

export default function LandingHeader({ t }: Props) {
  return (
    <header className="bg-card/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-8 px-5 sm:px-8">
        <Link
          href="/"
          animated={false}
          className="flex shrink-0 items-center opacity-100"
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {LandingNavItems.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="text-muted-foreground hover:text-foreground link-animated text-sm font-medium transition-colors"
            >
              {t(`header.nav.${key}`)}
            </a>
          ))}
        </nav>

        <div className="flex-1" />

        <div className="hidden items-center gap-1.5 md:flex">
          <Link
            href="/establishment/login"
            animated={false}
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'sm' }),
              'text-foreground opacity-100',
            )}
          >
            {t('header.login')}
          </Link>
          <Link
            href="/establishment/register/address"
            animated={false}
            className={cn(
              buttonVariants({ size: 'sm' }),
              'h-[42px] rounded-lg px-4 font-semibold opacity-100',
            )}
          >
            {t('header.register')}
          </Link>
        </div>

        <LandingMobileMenu />
      </div>
    </header>
  );
}
