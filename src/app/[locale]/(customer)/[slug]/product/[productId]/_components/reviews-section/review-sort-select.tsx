'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Translator } from '@/types/validations';
import { ReviewSortBy } from '../../_types/product-review';

type Props = {
  t: Translator;
  value: ReviewSortBy;
  onChange: (value: ReviewSortBy) => void;
};

export default function ReviewSortSelect({ t, value, onChange }: Props) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder={t('productDetail.reviews.sort.placeholder')} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="recent">
          {t('productDetail.reviews.sort.recent')}
        </SelectItem>
        <SelectItem value="oldest">
          {t('productDetail.reviews.sort.oldest')}
        </SelectItem>
        <SelectItem value="rating_desc">
          {t('productDetail.reviews.sort.ratingDesc')}
        </SelectItem>
        <SelectItem value="rating_asc">
          {t('productDetail.reviews.sort.ratingAsc')}
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
