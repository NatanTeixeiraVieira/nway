'use client';

import { Icon, IconName } from '@/components/icon';
import { SectionCard } from '@/components/section-card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { ActivePaymentMethod } from '../_types/payment-method';

const iconNameByCode: Record<string, IconName> = {
  credit_card: 'CreditCard',
  debit_card: 'CreditCard',
  pix: 'QrCode',
  cash: 'Banknote',
  bank_slip: 'Wallet',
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
    <SectionCard title={t('paymentMethod.title')}>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : paymentMethods.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            {t('paymentMethod.empty')}
          </p>
        ) : (
          <RadioGroup
            value={selectedPaymentMethodId ?? undefined}
            onValueChange={onSelect}
            className="gap-2.5"
          >
            {paymentMethods.map((method) => {
              const iconName: IconName =
                (method.code && iconNameByCode[method.code]) || 'Wallet';

              return (
                <label
                  key={method.id}
                  htmlFor={`payment-method-${method.id}`}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-lg border px-4.5 py-4 transition-colors',
                    selectedPaymentMethodId === method.id
                      ? 'border-primary bg-accent-subtle'
                      : 'hover:bg-secondary/50',
                  )}
                >
                  <RadioGroupItem
                    value={method.id}
                    id={`payment-method-${method.id}`}
                  />
                  <Icon name={iconName} className="text-muted-foreground size-[17px]" />
                  <span
                    className={cn(
                      'text-[14.5px]',
                      selectedPaymentMethodId === method.id && 'font-semibold',
                    )}
                  >
                    {method.name}
                  </span>
                </label>
              );
            })}
          </RadioGroup>
        )}
    </SectionCard>
  );
}
