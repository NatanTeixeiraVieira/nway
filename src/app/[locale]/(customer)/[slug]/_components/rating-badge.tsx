import { Icon } from '@/components/icon';
import { Translator } from '@/types/validations';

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

  const starSize = size === 'sm' ? 'size-[13px]' : 'size-[15px]';
  const textSize = size === 'sm' ? 'text-[12.5px]' : 'text-[13.5px]';

  return (
    <div
      className={`text-muted-foreground-soft flex items-center gap-1.5 ${textSize}`}
    >
      <Icon name="Star" className={`${starSize} fill-amber-400 text-amber-400`} />
      <span className="text-muted-foreground font-medium">{averageRating}</span>
      <span>
        ·{' '}
        {t('productDetail.reviewsCount').replace('{count}', String(reviewCount))}
      </span>
    </div>
  );
}
