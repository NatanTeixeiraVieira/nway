import { Translator } from '@/types/validations';
import { LandingSections } from '../../_constants/sections';
import SectionHeading from '../section-heading';

type Props = {
  t: Translator;
};

const STEPS = ['register', 'setup', 'sell'] as const;

export default function HowItWorksSection({ t }: Props) {
  return (
    <section
      id={LandingSections.howItWorks}
      className="bg-card scroll-mt-20 border-y"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          align="center"
          eyebrow={t('howItWorks.eyebrow')}
          title={t('howItWorks.title')}
        />

        <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0">
          <span
            aria-hidden
            className="bg-border-strong absolute top-[22px] right-[16.66%] left-[16.66%] hidden h-px md:block"
          />

          {STEPS.map((step, index) => (
            <li
              key={step}
              className="relative flex flex-col items-center gap-4 text-center md:px-8"
            >
              <span className="border-primary bg-card text-primary flex size-11 items-center justify-center rounded-full border-2 text-[15px] font-semibold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-semibold tracking-[-0.02em]">
                {t(`howItWorks.steps.${step}.title`)}
              </h3>
              <p className="text-muted-foreground max-w-[36ch] text-sm leading-relaxed">
                {t(`howItWorks.steps.${step}.description`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
