'use client';

import { Button } from '@/components/ui/button';
import { Translator } from '@/types/validations';
import { useState } from 'react';
import StarInput from '../star-input';

type Props = {
  t: Translator;
  initialRating?: number;
  isSubmitting: boolean;
  onSubmit: (rating: number) => void;
  onCancel?: () => void;
};

export default function ReviewForm({
  t,
  initialRating = 0,
  isSubmitting,
  onSubmit,
  onCancel,
}: Props) {
  const [rating, setRating] = useState(initialRating);

  return (
    <div className="space-y-4 rounded-lg border p-6">
      <h3 className="font-semibold">
        {t('productDetail.reviews.leaveReviewTitle')}
      </h3>

      <div className="space-y-2">
        <p className="text-sm font-medium">
          {t('productDetail.reviews.yourRating')}
        </p>
        <StarInput value={rating} onChange={setRating} disabled={isSubmitting} />
      </div>

      <div className="flex gap-2">
        <Button
          disabled={rating === 0 || isSubmitting}
          onClick={() => onSubmit(rating)}
        >
          {t('productDetail.reviews.submit')}
        </Button>

        {onCancel && (
          <Button variant="outline" disabled={isSubmitting} onClick={onCancel}>
            {t('productDetail.reviews.cancel')}
          </Button>
        )}
      </div>
    </div>
  );
}
