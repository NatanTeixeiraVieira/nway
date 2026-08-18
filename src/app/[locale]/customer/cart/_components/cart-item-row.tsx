import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Translator } from '@/types/validations';
import { AlertCircle, Minus, Package, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import {
  CartItem,
  SetCartItemAnswersRequest,
} from '@/app/[locale]/(customer)/[slug]/_types/cart';
import { formatCurrency } from '@/app/[locale]/(customer)/[slug]/_utils/format-currency';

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
    <Card className="flex-row gap-4 p-4">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted">
        {item.mainImageUrl ? (
          <Image
            src={item.mainImageUrl}
            alt={item.name}
            width={96}
            height={96}
            className="h-full w-full object-cover"
          />
        ) : (
          <Package className="h-8 w-8 text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold">{item.name}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-lg font-bold">
                {formatCurrency(item.unitPrice)}
              </p>
              {item.discountPercent != null && item.showOriginalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  {formatCurrency(item.originalPrice)}
                </p>
              )}
              {item.discountPercent != null && (
                <Badge className="bg-red-600 text-white hover:bg-red-600">
                  {item.discountPercent}% OFF
                </Badge>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            aria-label={t('items.remove')}
            className="text-destructive hover:text-destructive"
            onClick={() => onRequestRemove(item.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              disabled={item.quantity <= 1}
              onClick={() => onDecrease(item.id)}
              aria-label={t('items.decrease')}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-6 text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onIncrease(item.id)}
              aria-label={t('items.increase')}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            {t('items.subtotalLabel')}: {formatCurrency(item.subtotal)}
          </p>
        </div>

        {item.customFields.length > 0 && (
          <div className="mt-3 space-y-3 rounded-md border p-3">
            {isPending && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                {t('items.customFieldsPending')}
              </div>
            )}

            {item.customFields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <Label className="text-sm">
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
    </Card>
  );
}
