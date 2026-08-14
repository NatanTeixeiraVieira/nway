import { Translator } from '@/types/validations';
import { Star } from 'lucide-react';

type Props = {
  averageRating: number | null;
  reviewCount: number;
  t: Translator;
  size?: 'sm' | 'md';
};

export default function RatingBadge({
  averageRating,
  reviewCount,
  t,
  size = 'md',
}: Props) {
  if (averageRating == null) return null;

  const starSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div
      className={`flex items-center gap-1 ${textSize} text-muted-foreground`}
    >
      <div className="flex">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={
              index < Math.round(averageRating)
                ? `${starSize} fill-yellow-400 text-yellow-400`
                : `${starSize} text-muted-foreground`
            }
          />
        ))}
      </div>
      <span>
        {averageRating} (
        {t('productDetail.reviewsCount').replace('{count}', String(reviewCount))}
        )
      </span>
    </div>
  );
}
