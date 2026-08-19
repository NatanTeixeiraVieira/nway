import { Badge } from '@/components/ui/badge';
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
      <Badge variant="neutral" className="gap-2">
        <span className="size-1.5 rounded-full bg-violet-500" />
        {t('status.reactivationPending')}
      </Badge>
    );
  }

  if (deactivated) {
    return (
      <Badge variant="promo" className="gap-2">
        <span className="bg-destructive size-1.5 rounded-full" />
        {t('status.deactivated')}
      </Badge>
    );
  }

  if (suspended) {
    return (
      <Badge
        variant="neutral"
        className="bg-warning-muted text-warning-foreground gap-2 font-semibold"
      >
        <span className="bg-warning size-1.5 rounded-full" />
        {t('status.suspended')}
      </Badge>
    );
  }

  return (
    <Badge variant="success" className="gap-2">
      <span className="bg-success size-1.5 rounded-full" />
      {t('status.active')}
    </Badge>
  );
}
