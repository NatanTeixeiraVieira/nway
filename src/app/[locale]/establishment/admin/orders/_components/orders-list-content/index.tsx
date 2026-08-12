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
          <CardTitle>Lista de Pedidos</CardTitle>
          <div className="flex gap-4 items-center mt-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por número, cliente ou telefone..."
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
                          ? 'Todos os status'
                          : currentStatus?.name}
                      </span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">
                    <span>Todos os status</span>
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
                  <TableHead>Pedido</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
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
                          {order.itemsCount === 1 ? 'item' : 'itens'}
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
                      Nenhum pedido encontrado
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
              <span>
                Exibindo {startIndex + 1} a{' '}
                {Math.min(startIndex + itemsPerPage, totalItems)} de{' '}
                {totalItems}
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
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  Próximo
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
              Detalhes do Pedido {selectedOrder && `#${selectedOrder.orderNumber}`}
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
                <h3 className="font-semibold mb-2">Informações do Cliente</h3>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Nome:</span>{' '}
                    {selectedOrder.customer.name}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span>{' '}
                    {selectedOrder.customer.email}
                  </p>
                  <p>
                    <span className="font-medium">Telefone:</span>{' '}
                    {selectedOrder.customer.phone ?? '-'}
                  </p>
                </div>
              </div>

              {selectedOrder.deliveryAddress && (
                <div>
                  <h3 className="font-semibold mb-2">Endereço de Entrega</h3>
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
                    <p>CEP: {selectedOrder.deliveryAddress.postalCode}</p>
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-semibold mb-2">Itens do Pedido</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produto</TableHead>
                      <TableHead>Qtd</TableHead>
                      <TableHead>Preço Unit.</TableHead>
                      <TableHead className="text-right">Total</TableHead>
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
                <h3 className="font-semibold mb-2">Informações do Pedido</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Data/Hora:</span>
                    <span>{formatDateTime(selectedOrder.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Forma de Pagamento:</span>
                    <Badge variant="outline">
                      {selectedOrder.paymentMethodName}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Status:</span>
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
                      <span className="font-medium">Observações:</span>
                      <p className="mt-1 p-2 bg-muted rounded">
                        {selectedOrder.observation}
                      </p>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>Itens:</span>
                    <span>{formatCurrency(selectedOrder.value)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Entrega:</span>
                    <span>{formatCurrency(selectedOrder.deliveryValue)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-bold">Total:</span>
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
