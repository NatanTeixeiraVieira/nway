'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { Banknote, CreditCard, QrCode, Wallet } from 'lucide-react';
import { ActivePaymentMethod } from '../_types/payment-method';

const iconByCode: Record<string, typeof CreditCard> = {
  credit_card: CreditCard,
  debit_card: CreditCard,
  pix: QrCode,
  cash: Banknote,
  bank_slip: Wallet,
};

type Props = {
  t: Translator;
  paymentMethods: ActivePaymentMethod[];
  isLoading: boolean;
  selectedPaymentMethodId: string | null;
  onSelect: (id: string) => void;
};

export default function PaymentMethodSelector({
  t,
  paymentMethods,
  isLoading,
  selectedPaymentMethodId,
  onSelect,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{t('paymentMethod.title')}</CardTitle>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : paymentMethods.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t('paymentMethod.empty')}
          </p>
        ) : (
          <RadioGroup
            value={selectedPaymentMethodId ?? undefined}
            onValueChange={onSelect}
          >
            {paymentMethods.map((method) => {
              const Icon =
                (method.code && iconByCode[method.code]) || Wallet;

              return (
                <label
                  key={method.id}
                  htmlFor={`payment-method-${method.id}`}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-lg border p-4',
                    selectedPaymentMethodId === method.id && 'border-primary',
                  )}
                >
                  <RadioGroupItem
                    value={method.id}
                    id={`payment-method-${method.id}`}
                  />
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span>{method.name}</span>
                </label>
              );
            })}
          </RadioGroup>
        )}
      </CardContent>
    </Card>
  );
}
