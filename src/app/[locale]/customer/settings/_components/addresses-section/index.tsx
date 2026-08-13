'use client';

import { Badge } from '@/components/ui/badge';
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Masks } from '@/constants/masks';
import { cn } from '@/lib/utils';
import { Home, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { useAddressesSection } from './addresses-section';

const formatPostalCode = (postalCode: string) =>
  postalCode.replace(/(\d{5})(\d{3})/, '$1-$2');

export default function AddressesSection() {
  const {
    t,
    form,
    handleSubmit,
    isSubmitting,
    addresses,
    isLoadingAddresses,
    isDialogOpen,
    setIsDialogOpen,
    editingAddress,
    handleOpenCreate,
    handleEdit,
    resetDialog,
    handleCepBlur,
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    addressToDelete,
    handleRequestDelete,
    handleConfirmDelete,
    resetDeleteDialog,
    isDeleting,
    statesData,
    citiesData,
    handleSetDefault,
    isSettingDefault,
  } = useAddressesSection();

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Home className="h-5 w-5" />
            {t('addresses.title')}
          </CardTitle>
          <CardDescription>{t('addresses.subtitle')}</CardDescription>
        </div>

        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => (open ? setIsDialogOpen(true) : resetDialog())}
        >
          <Button onClick={handleOpenCreate}>
            <Plus className="h-4 w-4 mr-2" />
            {t('addresses.newAddress')}
          </Button>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingAddress
                  ? t('addresses.editAddress')
                  : t('addresses.newAddress')}
              </DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground -mt-2">
              {t('addresses.modalSubtitle')}
            </p>

            <Form form={form} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.name')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('addresses.form.namePlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.postalCode')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="00000-000"
                          mask={Masks.postalCode}
                          {...field}
                          onBlur={handleCepBlur}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="street"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('addresses.form.street')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="streetNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.streetNumber')}</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="complement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.complement')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('addresses.form.complementPlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="neighborhood"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.neighborhood')}</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.city')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {citiesData?.data.items.map(({ id, name }) => (
                            <SelectItem key={id} value={id}>
                              {name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('addresses.form.state')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="UF" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {statesData?.data.items.map(({ id, uf }) => (
                            <SelectItem key={id} value={id}>
                              {uf}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetDialog}
                  disabled={isSubmitting}
                >
                  {t('cancel')}
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting
                    ? t('addresses.form.saving')
                    : t('addresses.form.save')}
                </Button>
              </DialogFooter>
            </Form>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent className="space-y-3">
        {isLoadingAddresses ? (
          <p className="text-muted-foreground text-sm">{t('loading')}</p>
        ) : addresses.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            {t('addresses.noAddresses')}
          </p>
        ) : (
          addresses.map((address) => (
            <div
              key={address.id}
              className={cn(
                'rounded-lg border p-4 flex items-start justify-between gap-4',
                address.isDefault && 'border-primary',
              )}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{address.name}</span>
                  {address.isDefault && (
                    <Badge className="gap-1">
                      <Star className="h-3 w-3" />
                      {t('addresses.default')}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {address.street}
                  {address.streetNumber ? `, ${address.streetNumber}` : ''}
                  {address.complement ? ` - ${address.complement}` : ''}
                </p>
                <p className="text-sm text-muted-foreground">
                  {[address.neighborhood, `${address.city.name}/${address.city.stateUf}`]
                    .filter(Boolean)
                    .join(' - ')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t('addresses.postalCodeLabel')}:{' '}
                  {formatPostalCode(address.postalCode)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!address.isDefault && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSetDefault(address)}
                    disabled={isSettingDefault}
                  >
                    {t('addresses.makeDefault')}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t('addresses.edit')}
                  onClick={() => handleEdit(address)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t('addresses.remove')}
                  onClick={() => handleRequestDelete(address)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>

      <Dialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!open) resetDeleteDialog();
          else setIsDeleteDialogOpen(true);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('addresses.deleteDialog.title')}</DialogTitle>
          </DialogHeader>

          {addressToDelete && (
            <div className="rounded-md border bg-muted/30 px-3 py-2 text-sm">
              <span className="font-medium">{addressToDelete.name}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={resetDeleteDialog}
              disabled={isDeleting}
            >
              {t('cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting || !addressToDelete}
            >
              {isDeleting
                ? t('addresses.deleteDialog.deleting')
                : t('addresses.deleteDialog.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
