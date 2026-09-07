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

type RemoveSuspensionFormData = { reason: string };

type Props = {
  establishment: EstablishmentListItem | null;
  form: UseFormReturn<RemoveSuspensionFormData>;
  isConfirmOpen: boolean;
  setIsConfirmOpen: (open: boolean) => void;
  isRemoving: boolean;
  onClose: () => void;
  onRequestConfirm: () => void;
  onConfirm: () => void;
  t: Translator;
};

export function RemoveSuspensionDialog({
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
      <Dialog
        open={!!establishment}
        onOpenChange={(open) => !open && onClose()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('removeSuspensionDialog.title')}</DialogTitle>
          </DialogHeader>

          <Form form={form} onSubmit={onRequestConfirm} className="space-y-4">
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>
                    {t('removeSuspensionDialog.reasonLabel')}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      maxLength={1000}
                      rows={4}
                      placeholder={t(
                        'removeSuspensionDialog.reasonPlaceholder',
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
                {t('removeSuspensionDialog.cancel')}
              </Button>
              <Button type="submit">
                {t('removeSuspensionDialog.submit')}
              </Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t('removeSuspensionDialog.confirm.title')}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 text-sm">
                <p>
                  {t('removeSuspensionDialog.confirm.description').replace(
                    '{name}',
                    establishment?.name ?? '',
                  )}
                </p>
                <div className="rounded-md border bg-muted/30 p-3">
                  <p>
                    <span className="font-medium text-foreground">
                      {t('removeSuspensionDialog.reasonLabel')}:
                    </span>{' '}
                    {values.reason}
                  </p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isRemoving}>
              {t('removeSuspensionDialog.confirm.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={onConfirm} disabled={isRemoving}>
              {isRemoving && <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />}
              {t('removeSuspensionDialog.confirm.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
