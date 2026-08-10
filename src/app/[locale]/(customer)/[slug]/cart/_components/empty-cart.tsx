import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Translator } from '@/types/validations';
import { ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
  slug: string;
  t: Translator;
};

export default function EmptyCart({ slug, t }: Props) {
  return (
    <Card className="items-center px-6 py-16 text-center">
      <ShoppingBag className="mb-4 h-12 w-12 text-muted-foreground" />
      <h2 className="text-xl font-semibold">{t('empty.title')}</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        {t('empty.subtitle')}
      </p>
      <Link
        href={`/${slug}`}
        animated={false}
        className={cn(buttonVariants({ variant: 'default' }))}
      >
        {t('empty.continueShopping')}
      </Link>
    </Card>
  );
}
