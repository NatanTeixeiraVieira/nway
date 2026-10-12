import { Icon, IconName } from '@/components/icon';
import { Card } from '@/components/ui/card';
import { Translator } from '@/types/validations';
import { LandingSections } from '../../_constants/sections';
import SectionHeading from '../section-heading';

type Props = {
  t: Translator;
};

const FEATURES = [
  { key: 'catalog', icon: 'Tags' },
  { key: 'orders', icon: 'Bell' },
  { key: 'pages', icon: 'LayoutTemplate' },
  { key: 'personalization', icon: 'Palette' },
  { key: 'delivery', icon: 'Truck' },
  { key: 'openingHours', icon: 'Clock' },
  { key: 'payments', icon: 'CreditCard' },
  { key: 'team', icon: 'Users' },
] as const satisfies { key: string; icon: IconName }[];

export default function FeaturesSection({ t }: Props) {
  return (
    <section
      id={LandingSections.features}
      className="mx-auto flex max-w-[1240px] scroll-mt-20 flex-col gap-12 px-5 py-20 sm:px-8 lg:py-24"
    >
      <SectionHeading
        eyebrow={t('features.eyebrow')}
        title={t('features.title')}
        description={t('features.description')}
      />

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ key, icon }) => (
          <li key={key}>
            <Card className="hover:border-accent-border h-full gap-4 p-6 transition-colors">
              <span className="bg-accent text-accent-foreground flex size-10 items-center justify-center rounded-lg">
                <Icon name={icon} className="size-[18px]" />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[15.5px] font-semibold tracking-[-0.012em]">
                  {t(`features.items.${key}.title`)}
                </h3>
                <p className="text-muted-foreground text-[13.5px] leading-relaxed">
                  {t(`features.items.${key}.description`)}
                </p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
