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
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { deliveryPriceService } from './_services/delivery-price.service';
import { DeliveryPrice } from './_types/delivery-price';

const deliveryPriceSchema = z.object({
  radiusKm: z
    .string()
    .min(1, 'Raio é obrigatório')
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: 'Raio deve ser um número maior que 0',
    }),
  price: z
    .string()
    .min(1, 'Valor é obrigatório')
    .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, {
      message: 'Valor deve ser um número válido',
    }),
});

type DeliveryPriceFormData = z.infer<typeof deliveryPriceSchema>;

const DELIVERY_PRICE_QUERY_KEY = ['delivery-price'];

const Frete = () => {
  const queryClient = useQueryClient();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DeliveryPrice | null>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const form = useForm<DeliveryPriceFormData>({
    resolver: zodResolver(deliveryPriceSchema),
    defaultValues: {
      radiusKm: '',
      price: '',
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: DELIVERY_PRICE_QUERY_KEY,
    queryFn: async () => {
      const response = await deliveryPriceService.findAllPaginated();
      return response.data;
    },
  });

  const deliveryPrices = [...(data?.items ?? [])].sort(
    (a, b) => a.radiusKm - b.radiusKm,
  );

  const invalidateDeliveryPrices = () =>
    queryClient.invalidateQueries({ queryKey: DELIVERY_PRICE_QUERY_KEY });

  const createMutation = useMutation({
    mutationFn: deliveryPriceService.create,
    onSuccess: async () => {
      await invalidateDeliveryPrices();
      toast.success('Faixa adicionada', {
        description: 'A nova faixa de frete foi cadastrada com sucesso.',
      });
      setDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast.error('Erro ao salvar', {
        description: 'Não foi possível cadastrar a faixa de frete.',
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: deliveryPriceService.update,
    onSuccess: async () => {
      await invalidateDeliveryPrices();
      toast.success('Faixa atualizada', {
        description: 'A faixa de frete foi atualizada com sucesso.',
      });
      setDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast.error('Erro ao salvar', {
        description: 'Não foi possível atualizar a faixa de frete.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deliveryPriceService.delete,
    onSuccess: async () => {
      await invalidateDeliveryPrices();
      toast.success('Faixa removida', {
        description: 'A faixa de frete foi removida com sucesso.',
      });
      setItemToDelete(null);
    },
    onError: () => {
      toast.error('Erro ao remover', {
        description: 'Não foi possível remover a faixa de frete.',
      });
    },
  });

  const openNewDialog = () => {
    setEditingItem(null);
    form.reset({ radiusKm: '', price: '' });
    setDialogOpen(true);
  };

  const openEditDialog = (item: DeliveryPrice) => {
    setEditingItem(item);
    form.reset({
      radiusKm: item.radiusKm.toString(),
      price: item.price.toString(),
    });
    setDialogOpen(true);
  };

  const onSubmit = (formData: DeliveryPriceFormData) => {
    const radiusKm = Number(formData.radiusKm);
    const price = Number(formData.price);

    if (editingItem) {
      updateMutation.mutate({ id: editingItem.id, radiusKm, price });
    } else {
      createMutation.mutate({ radiusKm, price });
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const isDeleting = deleteMutation.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Configuração de Frete</h1>
          <p className="text-muted-foreground">
            Gerencie os preços de frete por raio de distância
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openNewDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Nova Faixa
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingItem ? 'Editar Faixa de Frete' : 'Nova Faixa de Frete'}
              </DialogTitle>
              <DialogDescription>
                Defina o raio de distância em quilômetros e o valor do frete
              </DialogDescription>
            </DialogHeader>
            <Form
              form={form}
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="radiusKm"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Raio até (km)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="Ex: 5"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Valor do Frete (R$)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="Ex: 8.00"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                  disabled={isSubmitting}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {editingItem ? 'Salvar Alterações' : 'Adicionar'}
                </Button>
              </DialogFooter>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Faixas de Frete por Distância
          </CardTitle>
          <CardDescription>
            Configure o valor do frete baseado na distância de entrega
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : deliveryPrices.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma faixa de frete cadastrada</p>
              <p className="text-sm">Adicione uma nova faixa para começar</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Distância</TableHead>
                  <TableHead>Valor do Frete</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deliveryPrices.map((item, index) => {
                  const previousRadius =
                    index > 0 ? deliveryPrices[index - 1].radiusKm : 0;
                  return (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium">
                          {previousRadius > 0 ? `${previousRadius} km` : '0 km'}{' '}
                          até {item.radiusKm} km
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => openEditDialog(item)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setItemToDelete(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <AlertDialog
        open={itemToDelete !== null}
        onOpenChange={() => setItemToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja remover esta faixa de frete? Esta ação não
              pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                itemToDelete && deleteMutation.mutate(itemToDelete)
              }
              disabled={isDeleting}
            >
              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirmar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Frete;
