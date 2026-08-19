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
    return (
      <Badge variant="promo" className="h-[30px] gap-2 px-2.5 text-[13px]">
        <span className="bg-destructive size-[7px] rounded-full" />
        {cancelledLabel}
      </Badge>
    );
  }

  // The dot carries the API-provided status color; the chip stays neutral so
  // arbitrary hues never have to work as a background for white text.
  return (
    <Badge variant="neutral" className="h-[30px] gap-2 px-2.5 text-[13px]">
      <span
        className="size-[7px] shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      {name}
    </Badge>
  );
}
