'use client';

import { Icon } from '@/components/icon';
import { useState } from 'react';

type Props = {
  value: number;
  onChange: (rating: number) => void;
  disabled?: boolean;
};

export default function StarInput({ value, onChange, disabled }: Props) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const displayValue = hoverValue ?? value;

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, index) => {
        const starValue = index + 1;

        return (
          <button
            key={starValue}
            type="button"
            disabled={disabled}
            aria-label={String(starValue)}
            onMouseEnter={() => setHoverValue(starValue)}
            onMouseLeave={() => setHoverValue(null)}
            onClick={() => onChange(starValue)}
            className="disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon
              name="Star"
              className={
                starValue <= displayValue
                  ? 'h-6 w-6 fill-yellow-400 text-yellow-400'
                  : 'h-6 w-6 text-muted-foreground'
              }
            />
          </button>
        );
      })}
    </div>
  );
}
