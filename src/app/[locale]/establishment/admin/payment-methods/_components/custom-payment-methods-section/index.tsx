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
import { Switch } from '@/components/ui/switch';
import { Icon } from '@/components/icon';
import { useGetTranslations } from '@/i18n/get-translations';
import { UseFormReturn } from 'react-hook-form';
import { TranslationAdminPaymentMethodsConstants } from '../../_constants/translation';
import { PaymentMethod, PaymentMethodFormData } from '../../_types/payment-methods';

type CustomPaymentMethodsSectionProps = {
  form: UseFormReturn<PaymentMethodFormData>;
  handleSubmit: (event?: React.BaseSyntheticEvent) => Promise<void>;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  editingPaymentMethod: PaymentMethod | null;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  paymentMethods: PaymentMethod[];
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  currentPage: number;
  totalPages: number;
  startIndex: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  handleOpenCreateDialog: () => void;
  handleEdit: (paymentMethod: PaymentMethod) => void;
  paymentMethodToDelete: PaymentMethod | null;
  setPaymentMethodToDelete: (paymentMethod: PaymentMethod | null) => void;
  handleConfirmDelete: () => void;
  resetDialog: () => void;
  onToggleActive: (paymentMethod: PaymentMethod, active: boolean) => void;
  isMethodChangingActivation: (id: string) => boolean;
};

export default function CustomPaymentMethodsSection({
  form,
  handleSubmit,
  isDialogOpen,
  setIsDialogOpen,
  editingPaymentMethod,
  isCreating,
  isUpdating,
  isDeleting,
  paymentMethods,
  searchTerm,
  onSearchTermChange,
  currentPage,
  totalPages,
  startIndex,
  itemsPerPage,
  onPageChange,
  handleOpenCreateDialog,
  handleEdit,
  paymentMethodToDelete,
  setPaymentMethodToDelete,
  handleConfirmDelete,
  resetDialog,
  onToggleActive,
  isMethodChangingActivation,
}: CustomPaymentMethodsSectionProps) {
  const t = useGetTranslations(TranslationAdminPaymentMethodsConstants.path);

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Icon name="CreditCard" className="h-5 w-5" />
                  {t('customSection.title')}
                </CardTitle>
                <CardDescription>
                  {t('customSection.description')}
                </CardDescription>
              </div>
              <Button onClick={handleOpenCreateDialog} size="sm">
                <Icon name="Plus" className="h-4 w-4 mr-2" />
                {t('customSection.addButton')}
              </Button>
            </div>
            <div className="relative">
              <Icon name="Search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t('customSection.searchPlaceholder')}
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {paymentMethods.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Icon name="CreditCard" className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>{t('customSection.emptyState.title')}</p>
              <p className="text-sm mt-1">
                {t('customSection.emptyState.subtitle')}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {isMethodChangingActivation(method.id) ? (
                      <Icon name="Loader2" className="h-4 w-4 animate-spin text-muted-foreground" />
                    ) : (
                      <Switch
                        checked={method.active}
                        onCheckedChange={(checked) =>
                          onToggleActive(method, checked)
                        }
                        disabled={isMethodChangingActivation(method.id)}
                      />
                    )}
                    <div>
                      <h4 className="font-medium">{method.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {method.active
                          ? t('customSection.active')
                          : t('customSection.inactive')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(method)}
                      disabled={isDeleting}
                    >
                      <Icon name="Pencil" className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setPaymentMethodToDelete(method)}
                      disabled={isDeleting}
                    >
                      <Icon name="Trash2" className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
              <span>
                {t('customSection.pagination.showingPrefix')}{' '}
                {startIndex + 1} {t('customSection.pagination.to')}{' '}
                {Math.min(startIndex + itemsPerPage, paymentMethods.length)}{' '}
                {t('customSection.pagination.of')} {paymentMethods.length}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  {t('customSection.pagination.previous')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onPageChange(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  {t('customSection.pagination.next')}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingPaymentMethod
                ? t('customSection.dialog.editTitle')
                : t('customSection.dialog.addTitle')}
            </DialogTitle>
            <DialogDescription>
              {editingPaymentMethod
                ? t('customSection.dialog.editDescription')
                : t('customSection.dialog.addDescription')}
            </DialogDescription>
          </DialogHeader>
          <Form form={form} onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>
                      {t('customSection.dialog.nameLabel')}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('customSection.dialog.namePlaceholder')}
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
                  onClick={resetDialog}
                  disabled={isCreating || isUpdating}
                >
                  {t('customSection.dialog.cancel')}
                </Button>
                <Button type="submit" disabled={isCreating || isUpdating}>
                  {isCreating || isUpdating
                    ? t('customSection.dialog.saving')
                    : editingPaymentMethod
                      ? t('customSection.dialog.update')
                      : t('customSection.dialog.create')}
                </Button>
              </DialogFooter>
            </div>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!paymentMethodToDelete}
        onOpenChange={(open) => {
          if (!open) setPaymentMethodToDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('customSection.deleteDialog.title')}</DialogTitle>
            <DialogDescription>
              {t('customSection.deleteDialog.description')}
            </DialogDescription>
          </DialogHeader>

          {paymentMethodToDelete && (
            <div className="rounded-md border bg-muted/30 px-3 py-2 text-sm">
              <span className="text-muted-foreground">
                {t('customSection.dialog.nameLabel')}:
              </span>{' '}
              <span className="font-medium">{paymentMethodToDelete.name}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setPaymentMethodToDelete(null)}
              disabled={isDeleting}
            >
              {t('customSection.dialog.cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
            >
              {isDeleting
                ? t('customSection.deleteDialog.deleting')
                : t('customSection.deleteDialog.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
