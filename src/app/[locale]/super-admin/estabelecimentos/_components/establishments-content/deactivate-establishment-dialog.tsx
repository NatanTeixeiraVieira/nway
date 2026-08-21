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
import { Textarea } from '@/components/ui/textarea';
import { Icon } from '@/components/icon';
import { Translator } from '@/types/validations';
import { UseFormReturn } from 'react-hook-form';
import { EstablishmentListItem } from '../../_types/establishment';

type DeactivateFormData = { reason: string };

type Props = {
  establishment: EstablishmentListItem | null;
  form: UseFormReturn<DeactivateFormData>;
  isConfirmOpen: boolean;
  setIsConfirmOpen: (open: boolean) => void;
  isDeactivating: boolean;
  onClose: () => void;
  onRequestConfirm: () => void;
  onConfirm: () => void;
  t: Translator;
};

export function DeactivateEstablishmentDialog({
  establishment,
  form,
  isConfirmOpen,
  setIsConfirmOpen,
  isDeactivating,
  onClose,
  onRequestConfirm,
  onConfirm,
  t,
}: Props) {
  const values = form.watch();

  return (
    <>
      <Dialog open={!!establishment} onOpenChange={(open) => !open && onClose()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('deactivateDialog.title')}</DialogTitle>
          </DialogHeader>

          <Form form={form} onSubmit={onRequestConfirm} className="space-y-4">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('deactivateDialog.reasonLabel')}</FormLabel>
                  <FormControl>
                    <Textarea
                      maxLength={1000}
                      rows={4}
                      placeholder={t('deactivateDialog.reasonPlaceholder')}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                {t('deactivateDialog.cancel')}
              </Button>
              <Button type="submit" variant="destructive">
                {t('deactivateDialog.submit')}
              </Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t('deactivateDialog.confirm.title')}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 text-sm">
                <p>
                  {t('deactivateDialog.confirm.description').replace(
                    '{name}',
                    establishment?.name ?? '',
                  )}
                </p>
                <div className="rounded-md border bg-muted/30 p-3">
                  <p>
                    <span className="font-medium text-foreground">
                      {t('deactivateDialog.reasonLabel')}:
                    </span>{' '}
                    {values.reason}
                  </p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeactivating}>
              {t('deactivateDialog.confirm.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={onConfirm}
              disabled={isDeactivating}
            >
              {isDeactivating && (
                <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
              )}
              {t('deactivateDialog.confirm.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
