'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { CreditCard } from 'lucide-react';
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
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Métodos de Pagamento Padrão
        </CardTitle>
        <CardDescription>
          Selecione quais métodos de pagamento padrão sua empresa aceita
        </CardDescription>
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
