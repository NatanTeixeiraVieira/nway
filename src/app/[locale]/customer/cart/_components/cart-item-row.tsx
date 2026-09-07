import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { Icon } from '@/components/icon';
import Image from 'next/image';
import { useState } from 'react';
import {
  CartItem,
  SetCartItemAnswersRequest,
} from '@/app/[locale]/(customer)/[slug]/_types/cart';
import { formatCurrency } from '@/utils/format-currency';

type Props = {
  item: CartItem;
  t: Translator;
  onIncrease: (cartItemId: string) => void;
  onDecrease: (cartItemId: string) => void;
  onRequestRemove: (cartItemId: string) => void;
  onSaveAnswers: (
    cartItemId: string,
    answers: SetCartItemAnswersRequest['answers'],
  ) => void;
  isSavingAnswers: boolean;
};

type DraftAnswer = {
  answerText?: string;
  answerOptionId?: string;
};

export default function CartItemRow({
  item,
  t,
  onIncrease,
  onDecrease,
  onRequestRemove,
  onSaveAnswers,
  isSavingAnswers,
}: Props) {
  const [draftAnswers, setDraftAnswers] = useState<Record<string, DraftAnswer>>(
    () =>
      Object.fromEntries(
        item.customFields.map((field) => [
          field.id,
          {
            answerText: field.currentAnswer?.answerText ?? undefined,
            answerOptionId: field.currentAnswer?.answerOptionId ?? undefined,
          },
        ]),
      ),
  );

  const pendingRequiredFields = item.customFields.filter(
    (field) => field.required && !field.currentAnswer,
  );
  const isPending = pendingRequiredFields.length > 0;

  const handleSave = () => {
    onSaveAnswers(
      item.id,
      item.customFields
        .map((field) => ({
          customFieldId: field.id,
          ...draftAnswers[field.id],
        }))
        .filter((answer) => answer.answerText || answer.answerOptionId),
    );
  };

  return (
    <div className="flex gap-4.5 p-5">
      <div className="bg-muted flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg">
        {item.mainImageUrl ? (
          <Image
            src={item.mainImageUrl}
            alt={item.name}
            width={96}
            height={96}
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon name="Package" className="text-muted-foreground size-8 opacity-60" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[15.5px] font-medium tracking-[-0.012em]">
            {item.name}
          </p>

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t('items.remove')}
            className="text-muted-foreground-soft hover:text-destructive shrink-0"
            onClick={() => onRequestRemove(item.id)}
          >
            <Icon name="Trash2" className="size-4" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[15px] font-semibold">
            {formatCurrency(item.unitPrice)}
          </span>
          {item.discountPercent != null && item.showOriginalPrice && (
            <span className="text-muted-foreground-soft text-[12.5px] line-through">
              {formatCurrency(item.originalPrice)}
            </span>
          )}
          {item.discountPercent != null && (
            <Badge variant="promo" className="h-[22px] px-2 text-[11.5px]">
              {item.discountPercent}% OFF
            </Badge>
          )}
          {!item.active && (
            <Badge variant="destructive" className="h-[22px] px-2 text-[11.5px]">
              {t('items.unavailable')}
            </Badge>
          )}
        </div>

        {!item.active && (
          <p className="text-destructive text-[12.5px]">
            {t('items.unavailableHint')}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="bg-card flex h-9 items-center overflow-hidden rounded-md border">
            <Button
              variant="ghost"
              className="h-full w-[34px] rounded-none border-r"
              disabled={item.quantity <= 1}
              onClick={() => onDecrease(item.id)}
              aria-label={t('items.decrease')}
            >
              <Icon name="Minus" className="size-3.5" />
            </Button>
            <span className="w-[38px] text-center text-sm font-semibold">
              {item.quantity}
            </span>
            <Button
              variant="ghost"
              className="h-full w-[34px] rounded-none border-l"
              onClick={() => onIncrease(item.id)}
              aria-label={t('items.increase')}
            >
              <Icon name="Plus" className="size-3.5" />
            </Button>
          </div>

          <p className="text-muted-foreground text-sm">
            {t('items.subtotalLabel')}{' '}
            <span className="text-foreground font-semibold">
              {formatCurrency(item.subtotal)}
            </span>
          </p>
        </div>

        {item.customFields.length > 0 && (
          <div
            className={cn(
              'mt-2 space-y-3.5 rounded-lg border p-4',
              isPending && 'border-destructive-border bg-destructive-subtle',
            )}
          >
            {isPending && (
              <div className="text-destructive-strong flex items-center gap-2 text-[13.5px] font-semibold">
                <Icon name="CircleAlert" className="size-[15px]" />
                {t('items.customFieldsPending')}
              </div>
            )}

            {item.customFields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <Label className="text-[13px] font-medium">
                  {field.label}
                  {field.required && (
                    <span className="text-destructive"> *</span>
                  )}
                </Label>

                {field.fieldType === 'text' ? (
                  <Input
                    value={draftAnswers[field.id]?.answerText ?? ''}
                    onChange={(e) =>
                      setDraftAnswers((prev) => ({
                        ...prev,
                        [field.id]: { answerText: e.target.value },
                      }))
                    }
                    placeholder={t('items.customFieldTextPlaceholder')}
                  />
                ) : (
                  <RadioGroup
                    value={draftAnswers[field.id]?.answerOptionId}
                    onValueChange={(value) =>
                      setDraftAnswers((prev) => ({
                        ...prev,
                        [field.id]: { answerOptionId: value },
                      }))
                    }
                  >
                    {field.options.map((option) => (
                      <div
                        key={option.id}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={option.id}
                          id={`${field.id}-${option.id}`}
                        />
                        <Label
                          htmlFor={`${field.id}-${option.id}`}
                          className="text-sm font-normal"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
              </div>
            ))}

            <Button
              type="button"
              size="sm"
              onClick={handleSave}
              disabled={isSavingAnswers}
            >
              {t('items.customFieldsSave')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
