'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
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
import { Eye, Filter, Loader2, Search } from 'lucide-react';
import { useOrdersList } from './orders-list-content';

const formatCurrency = (value: number) =>
  `R$ ${value.toFixed(2).replace('.', ',')}`;

const formatDateTime = (value: string) =>
  new Date(value).toLocaleString('pt-BR');

export default function OrdersListContent() {
  const {
    t,
    orders,
    statuses,
    isLoadingOrders,
    isLoadingOrderDetail,
    selectedOrder,
    isViewDialogOpen,
    setIsViewDialogOpen,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    startIndex,
    handleViewOrder,
    handleChangeStatus,
    isChangingStatus,
  } = useOrdersList();

  const currentStatus = statuses.find((status) => status.id === statusFilter);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('list.cardTitle')}</CardTitle>
          <div className="flex gap-4 items-center mt-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t('list.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      <span>
                        {statusFilter === 'todos'
                          ? t('list.filterAllLabel')
                          : currentStatus?.name}
                      </span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">
                    <span>{t('list.filterAllLabel')}</span>
                  </SelectItem>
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
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoadingOrders ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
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
                        <div className="font-medium">
                          #{order.orderNumber}
                        </div>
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
                        <div className="font-medium">
                          {order.customerName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {order.customerPhone ?? '-'}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDateTime(order.createdAt)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {formatCurrency(order.finalValue)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {order.paymentMethodName}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={order.statusId}
                        onValueChange={(value) =>
                          handleChangeStatus(order.id, value)
                        }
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
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewOrder(order.id)}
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
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
              <span>
                {t('list.pagination.showingPrefix')} {startIndex + 1}{' '}
                {t('list.pagination.to')}{' '}
                {Math.min(startIndex + itemsPerPage, totalItems)}{' '}
                {t('list.pagination.of')} {totalItems}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                >
                  {t('list.pagination.previous')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  {t('list.pagination.next')}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {t('list.detailDialog.titlePrefix')}{' '}
              {selectedOrder && `#${selectedOrder.orderNumber}`}
            </DialogTitle>
          </DialogHeader>

          {isLoadingOrderDetail && (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}

          {selectedOrder && !isLoadingOrderDetail && (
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
                      <TableHead>{t('list.detailDialog.table.product')}</TableHead>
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
                        <TableCell>{item.productName}</TableCell>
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
                    <Select
                      value={selectedOrder.status.id}
                      onValueChange={(value) =>
                        handleChangeStatus(selectedOrder.id, value)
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
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
