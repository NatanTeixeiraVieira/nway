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
import { toast } from '@/components/ui/sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, Filter, Search } from 'lucide-react';
import { useState } from 'react';
import OrdersStatusContent from './_components/orders-status-content';

interface StatusPedido {
  id: string;
  nome: string;
  descricao: string;
  cor: string;
  ordem: number;
  podeSerCancelado: boolean;
}

interface ItemPedido {
  id: string;
  nome: string;
  quantidade: number;
  preco: number;
  total: number;
}

interface Pedido {
  id: string;
  numero: string;
  cliente: {
    nome: string;
    email: string;
    telefone: string;
  };
  endereco: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    cep: string;
    complemento?: string;
  };
  itens: ItemPedido[];
  total: number;
  formaPagamento: string;
  statusId: string;
  dataHora: string;
  observacoes?: string;
}

const Pedidos = () => {
  const [statusPedidos, setStatusPedidos] = useState<StatusPedido[]>([
    {
      id: '1',
      nome: 'Aguardando Confirmação',
      descricao: 'Pedido recebido, aguardando confirmação',
      cor: '#fbbf24',
      ordem: 1,
      podeSerCancelado: true,
    },
    {
      id: '2',
      nome: 'Em Preparo',
      descricao: 'Pedido confirmado, em processo de preparo',
      cor: '#3b82f6',
      ordem: 2,
      podeSerCancelado: true,
    },
    {
      id: '3',
      nome: 'Saiu para Entrega',
      descricao: 'Pedido saiu para entrega',
      cor: '#f97316',
      ordem: 3,
      podeSerCancelado: false,
    },
    {
      id: '4',
      nome: 'Entregue',
      descricao: 'Pedido foi entregue com sucesso',
      cor: '#10b981',
      ordem: 4,
      podeSerCancelado: false,
    },
    {
      id: '5',
      nome: 'Cancelado',
      descricao: 'Pedido cancelado',
      cor: '#ef4444',
      ordem: 5,
      podeSerCancelado: false,
    },
  ]);

  const [pedidos, setPedidos] = useState<Pedido[]>([
    {
      id: '1',
      numero: 'PED-001',
      cliente: {
        nome: 'João Silva',
        email: 'joao@email.com',
        telefone: '(11) 99999-9999',
      },
      endereco: {
        rua: 'Rua das Flores',
        numero: '123',
        bairro: 'Centro',
        cidade: 'São Paulo',
        cep: '01234-567',
        complemento: 'Apto 45',
      },
      itens: [
        {
          id: '1',
          nome: 'Pizza Margherita',
          quantidade: 2,
          preco: 35.9,
          total: 71.8,
        },
        {
          id: '2',
          nome: 'Refrigerante Coca-Cola',
          quantidade: 2,
          preco: 8.5,
          total: 17.0,
        },
      ],
      total: 88.8,
      formaPagamento: 'Cartão de Crédito',
      statusId: '1',
      dataHora: '2024-01-15 18:30',
      observacoes: 'Pizza sem cebola',
    },
    {
      id: '2',
      numero: 'PED-002',
      cliente: {
        nome: 'Maria Santos',
        email: 'maria@email.com',
        telefone: '(11) 88888-8888',
      },
      endereco: {
        rua: 'Avenida Paulista',
        numero: '1000',
        bairro: 'Bela Vista',
        cidade: 'São Paulo',
        cep: '01310-100',
      },
      itens: [
        {
          id: '3',
          nome: 'Hambúrguer Artesanal',
          quantidade: 1,
          preco: 28.5,
          total: 28.5,
        },
        {
          id: '4',
          nome: 'Batata Frita',
          quantidade: 1,
          preco: 12.9,
          total: 12.9,
        },
        {
          id: '5',
          nome: 'Suco Natural',
          quantidade: 1,
          preco: 9.9,
          total: 9.9,
        },
      ],
      total: 51.3,
      formaPagamento: 'PIX',
      statusId: '2',
      dataHora: '2024-01-15 19:45',
    },
    {
      id: '3',
      numero: 'PED-003',
      cliente: {
        nome: 'Pedro Costa',
        email: 'pedro@email.com',
        telefone: '(11) 77777-7777',
      },
      endereco: {
        rua: 'Rua Augusta',
        numero: '500',
        bairro: 'Consolação',
        cidade: 'São Paulo',
        cep: '01305-000',
        complemento: 'Casa',
      },
      itens: [
        {
          id: '6',
          nome: 'Salada Caesar',
          quantidade: 1,
          preco: 22.9,
          total: 22.9,
        },
      ],
      total: 22.9,
      formaPagamento: 'Dinheiro',
      statusId: '4',
      dataHora: '2024-01-15 12:15',
    },
  ]);

  const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStatus, setEditingStatus] = useState<StatusPedido | null>(null);
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    cor: '#3b82f6',
    podeSerCancelado: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingStatus) {
      setStatusPedidos((prev) =>
        prev.map((status) =>
          status.id === editingStatus.id ? { ...status, ...formData } : status,
        ),
      );
      toast.success('Status atualizado com sucesso!');
    } else {
      const newStatus: StatusPedido = {
        id: Date.now().toString(),
        ...formData,
        ordem: statusPedidos.length + 1,
      };
      setStatusPedidos((prev) => [...prev, newStatus]);
      toast.success('Status criado com sucesso!');
    }

    setIsDialogOpen(false);
    setEditingStatus(null);
    setFormData({
      nome: '',
      descricao: '',
      cor: '#3b82f6',
      podeSerCancelado: true,
    });
  };

  const handleEdit = (status: StatusPedido) => {
    setEditingStatus(status);
    setFormData({
      nome: status.nome,
      descricao: status.descricao,
      cor: status.cor,
      podeSerCancelado: status.podeSerCancelado,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setStatusPedidos((prev) => prev.filter((status) => status.id !== id));
    toast.success('Status removido com sucesso!');
  };

  const openCreateDialog = () => {
    setEditingStatus(null);
    setFormData({
      nome: '',
      descricao: '',
      cor: '#3b82f6',
      podeSerCancelado: true,
    });
    setIsDialogOpen(true);
  };

  const handleStatusChange = (pedidoId: string, novoStatusId: string) => {
    setPedidos((prev) =>
      prev.map((pedido) =>
        pedido.id === pedidoId ? { ...pedido, statusId: novoStatusId } : pedido,
      ),
    );

    const status = statusPedidos.find((s) => s.id === novoStatusId);
    toast.success(`Status atualizado para: ${status?.nome}`);
  };

  const handleViewPedido = (pedido: Pedido) => {
    setSelectedPedido(pedido);
    setIsViewDialogOpen(true);
  };

  const getStatusById = (statusId: string) => {
    return statusPedidos.find((status) => status.id === statusId);
  };

  const filteredPedidos = pedidos.filter((pedido) => {
    const matchesSearch =
      pedido.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pedido.cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pedido.cliente.telefone.includes(searchTerm);

    const matchesStatus =
      statusFilter === 'todos' || pedido.statusId === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gestão de Pedidos</h1>
      </div>

      <Tabs defaultValue="status" className="space-y-6">
        <TabsList>
          <TabsTrigger value="status">Status de Pedidos</TabsTrigger>
          <TabsTrigger value="pedidos">Lista de Pedidos</TabsTrigger>
        </TabsList>

        <TabsContent value="status">
          <OrdersStatusContent />
        </TabsContent>

        <TabsContent value="pedidos">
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
                              : getStatusById(statusFilter)?.nome}
                          </span>
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">
                        <span>Todos os status</span>
                      </SelectItem>
                      {statusPedidos
                        .sort((a, b) => a.ordem - b.ordem)
                        .map((status) => (
                          <SelectItem key={status.id} value={status.id}>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: status.cor }}
                              />
                              <span>{status.nome}</span>
                            </div>
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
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
                  {filteredPedidos.map((pedido) => {
                    const status = getStatusById(pedido.statusId);
                    return (
                      <TableRow key={pedido.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{pedido.numero}</div>
                            <div className="text-sm text-muted-foreground">
                              {pedido.itens.length}{' '}
                              {pedido.itens.length === 1 ? 'item' : 'itens'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {pedido.cliente.nome}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {pedido.cliente.telefone}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {new Date(pedido.dataHora).toLocaleString('pt-BR')}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">
                            R$ {pedido.total.toFixed(2).replace('.', ',')}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {pedido.formaPagamento}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={pedido.statusId}
                            onValueChange={(value) =>
                              handleStatusChange(pedido.id, value)
                            }
                          >
                            <SelectTrigger className="w-[180px]">
                              <SelectValue>
                                <div className="flex items-center gap-2">
                                  <div
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: status?.cor }}
                                  />
                                  <span>{status?.nome}</span>
                                </div>
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {statusPedidos
                                .sort((a, b) => a.ordem - b.ordem)
                                .map((status) => (
                                  <SelectItem key={status.id} value={status.id}>
                                    <div className="flex items-center gap-2">
                                      <div
                                        className="w-2 h-2 rounded-full"
                                        style={{ backgroundColor: status.cor }}
                                      />
                                      <span>{status.nome}</span>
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
                            onClick={() => handleViewPedido(pedido)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {filteredPedidos.length === 0 && (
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
            </CardContent>
          </Card>

          {/* Dialog para visualizar detalhes do pedido */}
          <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  Detalhes do Pedido {selectedPedido?.numero}
                </DialogTitle>
              </DialogHeader>

              {selectedPedido && (
                <div className="space-y-6">
                  {/* Informações do Cliente */}
                  <div>
                    <h3 className="font-semibold mb-2">
                      Informações do Cliente
                    </h3>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-medium">Nome:</span>{' '}
                        {selectedPedido.cliente.nome}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span>{' '}
                        {selectedPedido.cliente.email}
                      </p>
                      <p>
                        <span className="font-medium">Telefone:</span>{' '}
                        {selectedPedido.cliente.telefone}
                      </p>
                    </div>
                  </div>

                  {/* Endereço de Entrega */}
                  <div>
                    <h3 className="font-semibold mb-2">Endereço de Entrega</h3>
                    <div className="text-sm p-3 bg-muted rounded-lg">
                      <p>
                        {selectedPedido.endereco.rua},{' '}
                        {selectedPedido.endereco.numero}
                      </p>
                      {selectedPedido.endereco.complemento && (
                        <p>{selectedPedido.endereco.complemento}</p>
                      )}
                      <p>
                        {selectedPedido.endereco.bairro} -{' '}
                        {selectedPedido.endereco.cidade}
                      </p>
                      <p>CEP: {selectedPedido.endereco.cep}</p>
                    </div>
                  </div>

                  {/* Itens do Pedido */}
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
                        {selectedPedido.itens.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.nome}</TableCell>
                            <TableCell>{item.quantidade}</TableCell>
                            <TableCell>
                              R$ {item.preco.toFixed(2).replace('.', ',')}
                            </TableCell>
                            <TableCell className="text-right">
                              R$ {item.total.toFixed(2).replace('.', ',')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Informações do Pedido */}
                  <div>
                    <h3 className="font-semibold mb-2">
                      Informações do Pedido
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">Data/Hora:</span>
                        <span>
                          {new Date(selectedPedido.dataHora).toLocaleString(
                            'pt-BR',
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Forma de Pagamento:</span>
                        <Badge variant="outline">
                          {selectedPedido.formaPagamento}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Status:</span>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: getStatusById(
                                selectedPedido.statusId,
                              )?.cor,
                            }}
                          />
                          <span>
                            {getStatusById(selectedPedido.statusId)?.nome}
                          </span>
                        </div>
                      </div>
                      {selectedPedido.observacoes && (
                        <div>
                          <span className="font-medium">Observações:</span>
                          <p className="mt-1 p-2 bg-muted rounded">
                            {selectedPedido.observacoes}
                          </p>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t">
                        <span className="font-bold">Total:</span>
                        <span className="font-bold text-lg">
                          R$ {selectedPedido.total.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Pedidos;
