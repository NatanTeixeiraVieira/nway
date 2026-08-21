'use client';

import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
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
import { Textarea } from '@/components/ui/textarea';
import { Translator } from '@/types/validations';
import { UseFormReturn } from 'react-hook-form';
import { CancelOrderFormData } from '../../_types/cancel-order-form-data';
import { CustomerOrderListItem } from '../../_types/customer-order';

type Props = {
  order: CustomerOrderListItem | null;
  form: UseFormReturn<CancelOrderFormData>;
  onOpenChange: (open: boolean) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  t: Translator;
};

export function CancelOrderDialog({
  order,
  form,
  onOpenChange,
  onSubmit,
  isSubmitting,
  t,
}: Props) {
  const reason = form.watch('reason');

  return (
    <Dialog open={!!order} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('orders.cancelDialog.title')}</DialogTitle>
          <DialogDescription>{t('orders.cancelDialog.warning')}</DialogDescription>
        </DialogHeader>

        <Form form={form} onSubmit={onSubmit} className="space-y-4">
          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormLabel required>{t('orders.cancelDialog.reasonLabel')}</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={4}
                    placeholder={t('orders.cancelDialog.reasonPlaceholder')}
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
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {t('orders.cancelDialog.cancel')}
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={!reason?.trim() || isSubmitting}
            >
              {isSubmitting && <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting
                ? t('orders.cancelDialog.confirming')
                : t('orders.cancelDialog.confirm')}
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
