'use client';

import { OrderStatusBadge } from '@/components/order-status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
import { Icon } from '@/components/icon';
import { Translator } from '@/types/validations';
import { formatCurrency } from '@/utils/format-currency';
import { OrderListItem, Status } from '../../../_types/order';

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
      <div className="flex items-center justify-center py-14">
        <Icon name="Loader2" className="text-muted-foreground size-6 animate-spin" />
      </div>
    );
  }

  return (
    <Table className="[&_tbody_tr:nth-child(even)]:bg-zebra">
      <TableHeader>
        <TableRow>
          <TableHead className="pl-0">{t('list.table.order')}</TableHead>
          <TableHead>{t('list.table.customer')}</TableHead>
          <TableHead>{t('list.table.dateTime')}</TableHead>
          <TableHead>{t('list.table.payment')}</TableHead>
          <TableHead>{t('list.table.status')}</TableHead>
          <TableHead className="text-right">{t('list.table.total')}</TableHead>
          <TableHead className="w-11 pr-0" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="pl-0">
              <div className="text-primary-strong text-[14.5px] font-semibold">
                #{order.orderNumber}
              </div>
              <div className="text-muted-foreground-soft text-[12.5px]">
                {order.itemsCount}{' '}
                {order.itemsCount === 1
                  ? t('list.itemSingular')
                  : t('list.itemPlural')}
              </div>
            </TableCell>
            <TableCell>
              <div className="text-sm font-medium">{order.customerName}</div>
              <div className="text-muted-foreground-soft text-[12.5px]">
                {order.customerPhone ?? '-'}
              </div>
            </TableCell>
            <TableCell className="text-muted-foreground text-sm">
              {formatDateTime(order.createdAt)}
            </TableCell>
            <TableCell>
              <Badge variant="neutral">{order.paymentMethodName}</Badge>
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
                  <SelectTrigger
                    size="sm"
                    className="bg-secondary w-[190px] border-transparent text-[13px] font-medium"
                  >
                    <SelectValue>
                      <div className="flex items-center gap-2">
                        <div
                          className="size-[7px] rounded-full"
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
                            className="size-[7px] rounded-full"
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
            <TableCell className="text-right text-[16.5px] font-semibold tracking-[-0.025em]">
              {formatCurrency(order.finalValue)}
            </TableCell>
            <TableCell className="pr-0 text-right">
              <Button
                size="icon-xs"
                variant="outline"
                aria-label={t('list.table.actions')}
                onClick={() => onViewOrder(order.id)}
              >
                <Icon name="ChevronRight" className="size-[15px] opacity-60" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
        {orders.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={7}
              className="text-muted-foreground py-14 text-center"
            >
              {t('list.emptyState')}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
