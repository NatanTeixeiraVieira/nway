'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Translator } from '@/types/validations';

type Props = {
  t: Translator;
  rating: number;
  isDeleting: boolean;
  onEdit: () => void;
  onRemove: () => void;
};

export default function MyReviewCard({
  t,
  rating,
  isDeleting,
  onEdit,
  onRemove,
}: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-6">
      <div className="space-y-2">
        <p className="text-sm font-medium">
          {t('productDetail.reviews.yourReviewTitle')}
        </p>
        <div className="flex">
          {Array.from({ length: 5 }, (_, index) => (
            <Icon
              name="Star"
              key={index}
              className={
                index < rating
                  ? 'h-5 w-5 fill-yellow-400 text-yellow-400'
                  : 'h-5 w-5 text-muted-foreground'
              }
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onEdit}>
          {t('productDetail.reviews.edit')}
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" disabled={isDeleting}>
              {t('productDetail.reviews.remove')}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {t('productDetail.reviews.removeConfirmTitle')}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t('productDetail.reviews.removeConfirmDescription')}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>
                {t('productDetail.reviews.cancel')}
              </AlertDialogCancel>
              <AlertDialogAction onClick={onRemove}>
                {t('productDetail.reviews.confirmRemove')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
