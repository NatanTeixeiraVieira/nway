type Props = {
  position: number;
};

export function PositionBadge({ position }: Props) {
  return (
    <span className="bg-secondary text-muted-foreground flex size-[26px] items-center justify-center rounded-sm text-[12.5px] font-semibold">
      {position}
    </span>
  );
}
