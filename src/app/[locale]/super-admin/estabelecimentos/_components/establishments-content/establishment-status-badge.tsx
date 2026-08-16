import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';

type Props = {
  deactivated: boolean;
  reactivationPending: boolean;
  suspended: boolean;
  t: Translator;
};

export function EstablishmentStatusBadge({
  deactivated,
  reactivationPending,
  suspended,
  t,
}: Props) {
  if (reactivationPending) {
    return (
      <Badge
        variant="outline"
        className="bg-purple-100 text-purple-800 hover:bg-purple-100 border-purple-200"
      >
        {t('status.reactivationPending')}
      </Badge>
    );
  }

  if (deactivated) {
    return (
      <Badge
        variant="outline"
        className="bg-red-100 text-red-800 hover:bg-red-100 border-red-200"
      >
        {t('status.deactivated')}
      </Badge>
    );
  }

  return (
    <Badge
      variant={suspended ? 'outline' : 'default'}
      className={cn(
        suspended &&
          'bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-yellow-200',
      )}
    >
      {suspended ? t('status.suspended') : t('status.active')}
    </Badge>
  );
}
