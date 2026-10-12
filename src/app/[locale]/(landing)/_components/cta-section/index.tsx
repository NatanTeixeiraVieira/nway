import { BrandMark } from '@/components/brand-mark';
import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';

type Props = {
  t: Translator;
};

export default function CtaSection({ t }: Props) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 lg:pb-24">
      <div className="bg-brand relative isolate overflow-hidden rounded-2xl px-6 py-12 sm:px-14 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 -right-24 -z-10 hidden -translate-y-1/2 sm:block"
        >
          <span className="border-brand-border block size-[340px] rotate-45 rounded-[56px] border" />
          <span className="bg-brand-card absolute inset-[70px] rotate-45 rounded-[36px]" />
        </div>

        <div className="flex max-w-[560px] flex-col items-start gap-5">
          <BrandMark inverted className="size-11" />
          <h2 className="text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance text-white sm:text-[38px]">
            {t('cta.title')}
          </h2>
          <p className="text-brand-foreground text-[15px] leading-relaxed">
            {t('cta.description')}
          </p>

          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/establishment/register/address"
              animated={false}
              className={cn(
                buttonVariants({ size: 'lg' }),
                'text-brand-active bg-white font-semibold opacity-100 hover:bg-white/90',
              )}
            >
              {t('cta.button')}
              <Icon name="ArrowRight" />
            </Link>
            <Link
              href="/establishment/login"
              animated={false}
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'lg' }),
                'text-brand-foreground hover:bg-brand-card opacity-100 hover:text-white',
              )}
            >
              {t('cta.login')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
