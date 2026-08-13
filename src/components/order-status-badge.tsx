import { Badge } from '@/components/ui/badge';

type Props = {
  name: string;
  color: string;
  canceledAt?: string | null;
  cancelledLabel: string;
};

export function OrderStatusBadge({
  name,
  color,
  canceledAt,
  cancelledLabel,
}: Props) {
  if (canceledAt) {
    return <Badge variant="destructive">{cancelledLabel}</Badge>;
  }

  return (
    <Badge style={{ backgroundColor: color }} className="text-white">
      {name}
    </Badge>
  );
}
