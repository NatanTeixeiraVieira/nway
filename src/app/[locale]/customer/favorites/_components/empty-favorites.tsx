import Link from '@/components/link';
import { Icon } from '@/components/icon';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';

type Props = {
  t: Translator;
};

export default function EmptyFavorites({ t }: Props) {
  return (
    <Card className="items-center gap-2 px-6 py-20 text-center">
      <Icon name="Heart" className="text-muted-foreground mb-2 size-12 opacity-40" />
      <h2 className="text-xl font-semibold tracking-[-0.02em]">
        {t('empty.title')}
      </h2>
      <p className="text-muted-foreground mb-4 text-sm">
        {t('empty.subtitle')}
      </p>
      <Link
        href="/customer/establishments"
        animated={false}
        className={cn(buttonVariants(), 'h-11 rounded-lg px-6 opacity-100')}
      >
        {t('empty.exploreButton')}
      </Link>
    </Card>
  );
}
