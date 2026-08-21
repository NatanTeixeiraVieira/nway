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

type RemoveDeactivationFormData = { reason: string };

type Props = {
  establishment: EstablishmentListItem | null;
  form: UseFormReturn<RemoveDeactivationFormData>;
  isConfirmOpen: boolean;
  setIsConfirmOpen: (open: boolean) => void;
  isRemoving: boolean;
  onClose: () => void;
  onRequestConfirm: () => void;
  onConfirm: () => void;
  t: Translator;
};

export function RemoveDeactivationDialog({
  establishment,
  form,
  isConfirmOpen,
  setIsConfirmOpen,
  isRemoving,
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
            <DialogTitle>{t('removeDeactivationDialog.title')}</DialogTitle>
          </DialogHeader>

          <Form form={form} onSubmit={onRequestConfirm} className="space-y-4">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>
                    {t('removeDeactivationDialog.reasonLabel')}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      maxLength={1000}
                      rows={4}
                      placeholder={t(
                        'removeDeactivationDialog.reasonPlaceholder',
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                {t('removeDeactivationDialog.cancel')}
              </Button>
              <Button type="submit">
                {t('removeDeactivationDialog.submit')}
              </Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t('removeDeactivationDialog.confirm.title')}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 text-sm">
                <p>
                  {t('removeDeactivationDialog.confirm.description').replace(
                    '{name}',
                    establishment?.name ?? '',
                  )}
                </p>
                <div className="rounded-md border bg-muted/30 p-3">
                  <p>
                    <span className="font-medium text-foreground">
                      {t('removeDeactivationDialog.reasonLabel')}:
                    </span>{' '}
                    {values.reason}
                  </p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isRemoving}>
              {t('removeDeactivationDialog.confirm.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={onConfirm} disabled={isRemoving}>
              {isRemoving && <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />}
              {t('removeDeactivationDialog.confirm.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
