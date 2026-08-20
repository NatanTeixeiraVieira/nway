import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

type Props = {
  quantity: number;
  onChange: (quantity: number) => void;
};

export default function QuantitySelector({ quantity, onChange }: Props) {
  return (
    <div className="bg-card flex h-12 items-center overflow-hidden rounded-lg border">
      <Button
        type="button"
        variant="ghost"
        className="h-full w-11 rounded-none border-r"
        aria-label="-"
        disabled={quantity <= MIN_QUANTITY}
        onClick={() => onChange(Math.max(MIN_QUANTITY, quantity - 1))}
      >
        <Icon name="Minus" className="size-[15px]" />
      </Button>

      <span className="w-12 text-center text-[15.5px] font-semibold">
        {quantity}
      </span>

      <Button
        type="button"
        variant="ghost"
        className="h-full w-11 rounded-none border-l"
        aria-label="+"
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => onChange(Math.min(MAX_QUANTITY, quantity + 1))}
      >
        <Icon name="Plus" className="size-[15px]" />
      </Button>
    </div>
  );
}
