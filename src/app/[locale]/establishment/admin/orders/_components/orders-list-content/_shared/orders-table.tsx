'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { OrderStatusBadge } from '@/components/order-status-badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Translator } from '@/types/validations';
import { Eye, Loader2 } from 'lucide-react';
import { OrderListItem, Status } from '../../../_types/order';

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace('.', ',')}`;

const formatDateTime = (value: string) =>
  new Date(value).toLocaleString('pt-BR');

type Props = {
  orders: OrderListItem[];
  statuses: Status[];
  isLoading: boolean;
  isFinalTab: boolean;
  isChangingStatus?: boolean;
  onChangeStatus?: (orderId: string, statusId: string) => void;
  onViewOrder: (orderId: string) => void;
  t: Translator;
};

export function OrdersTable({
  orders,
  statuses,
  isLoading,
  isFinalTab,
  isChangingStatus,
  onChangeStatus,
  onViewOrder,
  t,
}: Props) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t('list.table.order')}</TableHead>
          <TableHead>{t('list.table.customer')}</TableHead>
          <TableHead>{t('list.table.dateTime')}</TableHead>
          <TableHead>{t('list.table.total')}</TableHead>
          <TableHead>{t('list.table.payment')}</TableHead>
          <TableHead>{t('list.table.status')}</TableHead>
          <TableHead className="text-right">
            {t('list.table.actions')}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>
              <div>
                <div className="font-medium">#{order.orderNumber}</div>
                <div className="text-sm text-muted-foreground">
                  {order.itemsCount}{' '}
                  {order.itemsCount === 1
                    ? t('list.itemSingular')
                    : t('list.itemPlural')}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div>
                <div className="font-medium">{order.customerName}</div>
                <div className="text-sm text-muted-foreground">
                  {order.customerPhone ?? '-'}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="text-sm">{formatDateTime(order.createdAt)}</div>
            </TableCell>
            <TableCell>
              <div className="font-medium">
                {formatCurrency(order.finalValue)}
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="outline">{order.paymentMethodName}</Badge>
            </TableCell>
            <TableCell>
              {isFinalTab ? (
                <OrderStatusBadge
                  name={order.statusName}
                  color={order.statusColor}
                  canceledAt={order.canceledAt}
                  cancelledLabel={t('list.canceledBadge')}
                />
              ) : (
                <Select
                  value={order.statusId}
                  onValueChange={(value) => onChangeStatus?.(order.id, value)}
                  disabled={isChangingStatus}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: order.statusColor }}
                        />
                        <span>{order.statusName}</span>
                      </div>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status.id} value={status.id}>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: status.color }}
                          />
                          <span>{status.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </TableCell>
            <TableCell className="text-right">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onViewOrder(order.id)}
              >
                <Eye className="w-4 h-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
        {orders.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={7}
              className="text-center py-8 text-muted-foreground"
            >
              {t('list.emptyState')}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
