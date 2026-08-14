import { Translator } from '@/types/validations';
import { Star } from 'lucide-react';

// Mock: fixed placeholder rating until reviews are implemented.
const MOCK_RATING = 4.5;
const MOCK_REVIEW_COUNT = 128;

type Props = {
  t: Translator;
};

export default function StarRating({ t }: Props) {
  return (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
      <div className="flex">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={
              index < Math.round(MOCK_RATING)
                ? 'h-4 w-4 fill-yellow-400 text-yellow-400'
                : 'h-4 w-4 text-muted-foreground'
            }
          />
        ))}
      </div>
      <span>
        {MOCK_RATING} (
        {t('productDetail.reviewsCount').replace(
          '{count}',
          String(MOCK_REVIEW_COUNT),
        )}
        )
      </span>
    </div>
  );
}
