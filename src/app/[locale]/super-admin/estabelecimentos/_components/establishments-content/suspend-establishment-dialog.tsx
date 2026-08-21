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
import { Icon } from '@/components/icon';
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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Translator } from '@/types/validations';
import { UseFormReturn } from 'react-hook-form';
import { EstablishmentListItem } from '../../_types/establishment';

type SuspendFormData = { durationInDays: number; reason: string };

type Props = {
  establishment: EstablishmentListItem | null;
  form: UseFormReturn<SuspendFormData>;
  isConfirmOpen: boolean;
  setIsConfirmOpen: (open: boolean) => void;
  isSuspending: boolean;
  onClose: () => void;
  onRequestConfirm: () => void;
  onConfirm: () => void;
  t: Translator;
};

export function SuspendEstablishmentDialog({
  establishment,
  form,
  isConfirmOpen,
  setIsConfirmOpen,
  isSuspending,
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
            <DialogTitle>{t('suspendDialog.title')}</DialogTitle>
          </DialogHeader>

          <Form form={form} onSubmit={onRequestConfirm} className="space-y-4">
            <FormField
              control={form.control}
              name="durationInDays"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('suspendDialog.durationLabel')}</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      max={30}
                      {...field}
                      onChange={(event) =>
                        field.onChange(Number(event.target.value))
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('suspendDialog.reasonLabel')}</FormLabel>
                  <FormControl>
                    <Textarea
                      maxLength={1000}
                      rows={4}
                      placeholder={t('suspendDialog.reasonPlaceholder')}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                {t('suspendDialog.cancel')}
              </Button>
              <Button type="submit">{t('suspendDialog.submit')}</Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t('suspendDialog.confirm.title')}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2 text-sm">
                <p>
                  {t('suspendDialog.confirm.description').replace(
                    '{name}',
                    establishment?.name ?? '',
                  )}
                </p>
                <div className="rounded-md border bg-muted/30 p-3 space-y-1">
                  <p>
                    <span className="font-medium text-foreground">
                      {t('suspendDialog.durationLabel')}:
                    </span>{' '}
                    {values.durationInDays} {t('suspendDialog.days')}
                  </p>
                  <p>
                    <span className="font-medium text-foreground">
                      {t('suspendDialog.reasonLabel')}:
                    </span>{' '}
                    {values.reason}
                  </p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSuspending}>
              {t('suspendDialog.confirm.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={onConfirm} disabled={isSuspending}>
              {isSuspending && <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />}
              {t('suspendDialog.confirm.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
