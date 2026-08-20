import { Icon } from '@/components/icon';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Translator } from '@/types/validations';
import { cn } from '@/lib/utils';

type Props = {
  t: Translator;
};

export default function EmptyCart({ t }: Props) {
  return (
    <Card className="items-center gap-2 px-6 py-20 text-center">
      <Icon name="ShoppingBag" className="mb-4 h-12 w-12 text-muted-foreground" />
      <h2 className="text-xl font-semibold">{t('empty.title')}</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        {t('empty.subtitle')}
      </p>
      <Link
        href="/customer/establishments"
        animated={false}
        className={cn(buttonVariants({ variant: 'default' }))}
      >
        {t('empty.continueShopping')}
      </Link>
    </Card>
  );
}
