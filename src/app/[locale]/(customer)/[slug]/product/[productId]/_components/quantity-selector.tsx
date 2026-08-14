import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

type Props = {
  quantity: number;
  onChange: (quantity: number) => void;
};

export default function QuantitySelector({ quantity, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={quantity <= MIN_QUANTITY}
        onClick={() => onChange(Math.max(MIN_QUANTITY, quantity - 1))}
      >
        <Minus className="h-4 w-4" />
      </Button>

      <span className="w-8 text-center font-medium">{quantity}</span>

      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => onChange(Math.min(MAX_QUANTITY, quantity + 1))}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
