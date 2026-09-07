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
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { useState } from 'react';
import { OrderDetail, Status } from '../../../_types/order';

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace('.', ',')}`;

const formatDateTime = (value: string) =>
  new Date(value).toLocaleString('pt-BR');

type Props = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedOrder?: OrderDetail;
  isLoadingOrderDetail: boolean;
  statuses: Status[];
  isChangingStatus: boolean;
  onChangeStatus: (orderId: string, statusId: string) => void;
  isFinalizing: boolean;
  onFinalizeOrder: (orderId: string) => void;
  t: Translator;
};

export function OrderDetailDialog({
  isOpen,
  onOpenChange,
  selectedOrder,
  isLoadingOrderDetail,
  statuses,
  isChangingStatus,
  onChangeStatus,
  isFinalizing,
  onFinalizeOrder,
  t,
}: Props) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // The final status is reachable only through the finalize button: setting it
  // here would leave the order without a finishedAt and permanently stuck.
  const selectableStatuses = statuses.filter((status) => !status.isFinal);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {t('list.detailDialog.titlePrefix')}{' '}
            {selectedOrder && `#${selectedOrder.orderNumber}`}
          </DialogTitle>
        </DialogHeader>

        {isLoadingOrderDetail && (
          <div className="flex items-center justify-center p-8">
            <Icon name="Loader2" className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        )}

        {selectedOrder && !isLoadingOrderDetail && (
          <>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">
                  {t('list.detailDialog.customerInfoTitle')}
                </h3>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">
                      {t('list.detailDialog.nameLabel')}
                    </span>{' '}
                    {selectedOrder.customer.name}
                  </p>
                  <p>
                    <span className="font-medium">
                      {t('list.detailDialog.emailLabel')}
                    </span>{' '}
                    {selectedOrder.customer.email}
                  </p>
                  <p>
                    <span className="font-medium">
                      {t('list.detailDialog.phoneLabel')}
                    </span>{' '}
                    {selectedOrder.customer.phone ?? '-'}
                  </p>
                </div>
              </div>

              {selectedOrder.deliveryAddress && (
                <div>
                  <h3 className="font-semibold mb-2">
                    {t('list.detailDialog.deliveryAddressTitle')}
                  </h3>
                  <div className="text-sm p-3 bg-muted rounded-lg">
                    <p>
                      {selectedOrder.deliveryAddress.street}
                      {selectedOrder.deliveryAddress.streetNumber &&
                        `, ${selectedOrder.deliveryAddress.streetNumber}`}
                    </p>
                    {selectedOrder.deliveryAddress.complement && (
                      <p>{selectedOrder.deliveryAddress.complement}</p>
                    )}
                    <p>
                      {[
                        selectedOrder.deliveryAddress.neighborhood,
                        selectedOrder.deliveryAddress.cityName &&
                        selectedOrder.deliveryAddress.stateUf
                          ? `${selectedOrder.deliveryAddress.cityName} - ${selectedOrder.deliveryAddress.stateUf}`
                          : selectedOrder.deliveryAddress.cityName,
                      ]
                        .filter(Boolean)
                        .join(' - ')}
                    </p>
                    <p>
                      {t('list.detailDialog.postalCodeLabel')}{' '}
                      {selectedOrder.deliveryAddress.postalCode}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-semibold mb-2">
                  {t('list.detailDialog.itemsTitle')}
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>
                        {t('list.detailDialog.table.product')}
                      </TableHead>
                      <TableHead>
                        {t('list.detailDialog.table.quantity')}
                      </TableHead>
                      <TableHead>
                        {t('list.detailDialog.table.unitPrice')}
                      </TableHead>
                      <TableHead className="text-right">
                        {t('list.detailDialog.table.total')}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          {item.productName}
                          {item.customFieldAnswers.length > 0 && (
                            <ul className="mt-1 text-xs text-muted-foreground">
                              {item.customFieldAnswers.map((answer) => (
                                <li key={answer.label}>
                                  {answer.label}: {answer.value}
                                </li>
                              ))}
                            </ul>
                          )}
                        </TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>
                          {formatCurrency(item.unitPrice)}
                        </TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(item.totalValue)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div>
                <h3 className="font-semibold mb-2">
                  {t('list.detailDialog.orderInfoTitle')}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">
                      {t('list.detailDialog.dateTimeLabel')}
                    </span>
                    <span>{formatDateTime(selectedOrder.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">
                      {t('list.detailDialog.paymentMethodLabel')}
                    </span>
                    <Badge variant="outline">
                      {selectedOrder.paymentMethodName}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">
                      {t('list.detailDialog.statusLabel')}
                    </span>
                    {selectedOrder.status.isFinal || selectedOrder.canceledAt ? (
                      <Badge
                        style={{ backgroundColor: selectedOrder.status.color }}
                        className="text-white"
                      >
                        {selectedOrder.status.name}
                      </Badge>
                    ) : (
                      <Select
                        value={selectedOrder.status.id}
                        onValueChange={(value) =>
                          onChangeStatus(selectedOrder.id, value)
                        }
                        disabled={isChangingStatus}
                      >
                        <SelectTrigger className="w-[180px]">
                          <SelectValue>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor: selectedOrder.status.color,
                                }}
                              />
                              <span>{selectedOrder.status.name}</span>
                            </div>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {selectableStatuses.map((status) => (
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
                  </div>
                  {selectedOrder.observation && (
                    <div>
                      <span className="font-medium">
                        {t('list.detailDialog.observationsLabel')}
                      </span>
                      <p className="mt-1 p-2 bg-muted rounded">
                        {selectedOrder.observation}
                      </p>
                    </div>
                  )}
                  {selectedOrder.canceledAt && (
                    <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3 space-y-1">
                      <p className="font-medium text-destructive">
                        {t('list.detailDialog.canceledTitle')}
                      </p>
                      <p>
                        {t('list.detailDialog.canceledAtLabel')}{' '}
                        {formatDateTime(selectedOrder.canceledAt)}
                      </p>
                      <p>
                        {t('list.detailDialog.cancelationReasonLabel')}{' '}
                        {selectedOrder.cancelationReason}
                      </p>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>{t('list.detailDialog.itemsValueLabel')}</span>
                    <span>{formatCurrency(selectedOrder.value)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>{t('list.detailDialog.deliveryValueLabel')}</span>
                    <span>{formatCurrency(selectedOrder.deliveryValue)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-bold">
                      {t('list.detailDialog.totalLabel')}
                    </span>
                    <span className="font-bold text-lg">
                      {formatCurrency(selectedOrder.finalValue)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {!selectedOrder.status.isFinal && !selectedOrder.canceledAt && (
              <DialogFooter>
                <Button
                  onClick={() => setIsConfirmOpen(true)}
                  disabled={isFinalizing}
                >
                  {isFinalizing
                    ? t('list.detailDialog.finalizing')
                    : t('list.detailDialog.finalizeButton')}
                </Button>
              </DialogFooter>
            )}
          </>
        )}
      </DialogContent>

      {selectedOrder && (
        <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {t('list.detailDialog.finalizeConfirm.title')}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t('list.detailDialog.finalizeConfirm.description')}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isFinalizing}>
                {t('list.detailDialog.finalizeConfirm.cancel')}
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  onFinalizeOrder(selectedOrder.id);
                  setIsConfirmOpen(false);
                }}
                disabled={isFinalizing}
              >
                {isFinalizing && (
                  <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                )}
                {t('list.detailDialog.finalizeConfirm.confirm')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </Dialog>
  );
}
