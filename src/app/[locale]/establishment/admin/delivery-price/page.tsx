'use client';

import { PageHeading } from '@/components/page-heading';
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
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Icon } from '@/components/icon';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { TranslationAdminDeliveryPriceConstants } from './_constants/translation';
import { deliveryPriceService } from './_services/delivery-price.service';
import { DeliveryPrice } from './_types/delivery-price';
import {
  deliveryPriceSchemaInfer,
  useDeliveryPriceSchema,
} from './_validations/delivery-price-schema';

type DeliveryPriceFormData = z.infer<typeof deliveryPriceSchemaInfer>;

const DELIVERY_PRICE_QUERY_KEY = ['delivery-price'];

const Frete = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminDeliveryPriceConstants.path);
  const { deliveryPriceSchema } = useDeliveryPriceSchema();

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
      toast.success(t('toasts.createSuccessTitle'), {
        description: t('toasts.createSuccessDescription'),
      });
      setDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast.error(t('toasts.createErrorTitle'), {
        description: t('toasts.createErrorDescription'),
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: deliveryPriceService.update,
    onSuccess: async () => {
      await invalidateDeliveryPrices();
      toast.success(t('toasts.updateSuccessTitle'), {
        description: t('toasts.updateSuccessDescription'),
      });
      setDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast.error(t('toasts.updateErrorTitle'), {
        description: t('toasts.updateErrorDescription'),
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deliveryPriceService.delete,
    onSuccess: async () => {
      await invalidateDeliveryPrices();
      toast.success(t('toasts.deleteSuccessTitle'), {
        description: t('toasts.deleteSuccessDescription'),
      });
      setItemToDelete(null);
    },
    onError: () => {
      toast.error(t('toasts.deleteErrorTitle'), {
        description: t('toasts.deleteErrorDescription'),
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
    <div className="flex flex-col gap-8">
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <PageHeading
          size="lg"
          title={t('page.title')}
          description={t('page.description')}
          action={
            <DialogTrigger asChild>
              <Button onClick={openNewDialog}>
                <Icon name="Plus" className="size-4" />
                {t('newButton')}
              </Button>
            </DialogTrigger>
          }
        />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingItem ? t('dialog.editTitle') : t('dialog.newTitle')}
              </DialogTitle>
              <DialogDescription>{t('dialog.description')}</DialogDescription>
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
                    <FormLabel required>{t('radiusLabel')}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        min={0.1}
                        max={1000}
                        placeholder={t('radiusPlaceholder')}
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
                    <FormLabel required>{t('priceLabel')}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        min={0.1}
                        max={1000}
                        placeholder={t('pricePlaceholder')}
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
                  {t('cancel')}
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && (
                    <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {editingItem ? t('save') : t('create')}
                </Button>
              </DialogFooter>
            </Form>
          </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Icon name="MapPin" className="h-5 w-5" />
            {t('card.title')}
          </CardTitle>
          <CardDescription>{t('card.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Icon name="Loader2" className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : deliveryPrices.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Icon name="MapPin" className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{t('emptyState.title')}</p>
              <p className="text-sm">{t('emptyState.subtitle')}</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('table.distance')}</TableHead>
                  <TableHead>{t('table.price')}</TableHead>
                  <TableHead className="text-right">
                    {t('table.actions')}
                  </TableHead>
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
                          {t('table.distanceUpTo')} {item.radiusKm} km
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
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditDialog(item)}
                          >
                            <Icon name="Pencil" className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setItemToDelete(item.id)}
                          >
                            <Icon name="Trash2" className="h-4 w-4" />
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
            <AlertDialogTitle>{t('deleteDialog.title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('deleteDialog.description')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>
              {t('deleteDialog.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                itemToDelete && deleteMutation.mutate(itemToDelete)
              }
              disabled={isDeleting}
            >
              {isDeleting && <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />}
              {t('deleteDialog.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Frete;
