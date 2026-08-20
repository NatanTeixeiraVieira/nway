'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Icon } from '@/components/icon';
import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationAdminPaymentMethodsConstants } from '../../_constants/translation';
import { PaymentMethodDefault } from '../../_types/payment-methods';

type DefaultPaymentMethodsSectionProps = {
  methods: PaymentMethodDefault[];
  activeMethods: Record<string, boolean>;
  onToggle: (
    code: string,
    active: boolean,
    paymentMethodDefaultId?: string,
  ) => void;
};

export default function DefaultPaymentMethodsSection({
  methods,
  activeMethods,
  onToggle,
}: DefaultPaymentMethodsSectionProps) {
  const t = useGetTranslations(TranslationAdminPaymentMethodsConstants.path);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon name="CreditCard" className="h-5 w-5" />
          {t('defaultSection.title')}
        </CardTitle>
        <CardDescription>{t('defaultSection.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          {methods.map((method) => (
            <div
              key={method.code}
              className="flex items-center justify-between"
            >
              <div className="space-y-1">
                <h4 className="font-medium">{method.name}</h4>
              </div>
              <Switch
                checked={activeMethods[method.code] ?? false}
                onCheckedChange={(checked) =>
                  onToggle(method.code, checked, method.id)
                }
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
