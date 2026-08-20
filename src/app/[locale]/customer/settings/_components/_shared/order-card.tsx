'use client';

import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { OrderStatusBadge } from '@/components/order-status-badge';
import { Translator } from '@/types/validations';
import { CustomerOrderListItem } from '../../_types/customer-order';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('pt-BR');

type Props = {
  order: CustomerOrderListItem;
  isActive: boolean;
  onCancelOrder?: (order: CustomerOrderListItem) => void;
  t: Translator;
};

export function OrderCard({ order, isActive, onCancelOrder, t }: Props) {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">
            {t('orders.orderPrefix')} #{order.orderNumber}
          </h3>
          <p className="text-sm text-muted-foreground">
            {order.establishmentName}
          </p>
        </div>
        <OrderStatusBadge
          name={order.status.name}
          color={order.status.color}
          canceledAt={order.canceledAt}
          cancelledLabel={t('orders.canceledBadge')}
        />
      </div>

      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Icon name="Calendar" className="h-4 w-4" />
        {formatDate(order.createdAt)}
      </div>

      <div className="border-t pt-4">
        <p className="text-sm font-medium mb-2">{t('orders.itemsLabel')}</p>
        <div className="space-y-1">
          {order.items.map((item) => (
            <div key={item.id} className="text-sm">
              <div className="flex justify-between">
                <span>
                  {item.quantity}x {item.productName}
                </span>
                <span>{currencyFormatter.format(item.totalValue)}</span>
              </div>
              {item.customFieldAnswers.length > 0 && (
                <ul className="text-xs text-muted-foreground">
                  {item.customFieldAnswers.map((answer) => (
                    <li key={answer.label}>
                      {answer.label}: {answer.value}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1 text-sm text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Icon name="MapPin" className="h-4 w-4" />
          {order.deliveryAddress.street}
          {order.deliveryAddress.streetNumber &&
            `, ${order.deliveryAddress.streetNumber}`}
          {order.deliveryAddress.neighborhood &&
            ` - ${order.deliveryAddress.neighborhood}`}
        </div>
        <p>
          {t('orders.paymentLabel')} {order.paymentMethodName}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <p className="font-bold">
          {t('orders.totalLabel')} {currencyFormatter.format(order.finalValue)}
        </p>
        {isActive && order.status.allowCancellation && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onCancelOrder?.(order)}
          >
            {t('orders.cancelButton')}
          </Button>
        )}
      </div>
    </Card>
  );
}
