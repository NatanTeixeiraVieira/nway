import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { Heart } from 'lucide-react';

type Props = {
  t: Translator;
};

export default function EmptyFavorites({ t }: Props) {
  return (
    <Card className="items-center px-6 py-16 text-center">
      <Heart className="mb-4 h-12 w-12 text-muted-foreground" />
      <h2 className="text-xl font-semibold">{t('empty.title')}</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        {t('empty.subtitle')}
      </p>
      <Link
        href="/customer/establishments"
        animated={false}
        className={cn(buttonVariants({ variant: 'default' }))}
      >
        {t('empty.exploreButton')}
      </Link>
    </Card>
  );
}
