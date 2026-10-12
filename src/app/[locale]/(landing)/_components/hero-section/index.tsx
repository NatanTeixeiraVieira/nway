import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { SearchField } from '@/components/search-field';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import HeroPreview from './hero-preview';

type Props = {
  t: Translator;
};

const SEARCH_INPUT_ID = 'landing-establishment-search';

export default function HeroSection({ t }: Props) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_85%_20%,var(--accent),transparent_70%),radial-gradient(40%_40%_at_0%_100%,var(--accent-subtle),transparent_70%)]"
      />

      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-16 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-28">
        <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 flex flex-col items-start gap-6 motion-safe:duration-700">
          <span className="border-accent-border bg-accent-subtle text-accent-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12.5px] font-medium">
            <span className="bg-primary size-1.5 rounded-full" />
            {t('hero.eyebrow')}
          </span>

          <h1 className="text-[40px] leading-[1.04] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-[58px]">
            {t('hero.title')}
          </h1>

          <p className="text-muted-foreground max-w-[54ch] text-base leading-relaxed sm:text-[17px]">
            {t('hero.description')}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/establishment/register/address"
              animated={false}
              className={cn(
                buttonVariants({ size: 'lg' }),
                'font-semibold opacity-100',
              )}
            >
              {t('hero.primaryCta')}
              <Icon name="ArrowRight" />
            </Link>
            <Link
              href="/customer/establishments"
              animated={false}
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'text-foreground opacity-100',
              )}
            >
              {t('hero.secondaryCta')}
            </Link>
          </div>

          <form
            action="/customer/establishments"
            method="get"
            role="search"
            className="mt-4 flex w-full max-w-[460px] flex-col gap-2.5 border-t pt-6"
          >
            <label htmlFor={SEARCH_INPUT_ID} className="eyebrow-label">
              {t('hero.searchLabel')}
            </label>
            <div className="flex gap-2">
              <SearchField
                id={SEARCH_INPUT_ID}
                name="search"
                placeholder={t('hero.searchPlaceholder')}
                containerClassName="flex-1 sm:w-auto"
              />
              <Button type="submit" variant="secondary" className="border">
                {t('hero.searchSubmit')}
              </Button>
            </div>
          </form>
        </div>

        <HeroPreview t={t} />
      </div>
    </section>
  );
}
