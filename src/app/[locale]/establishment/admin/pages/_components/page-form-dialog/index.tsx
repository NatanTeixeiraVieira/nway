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
import { AppError } from '@/errors/app-error';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import { PagesFormData } from '../../_types/pages-form-data';
import { usePageSchema } from '../../_validation/page-schema';
import { useErrorHandling } from '@/hooks/use-error-handling';

type PageFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: PagesFormData) => void;
  isSubmitting: boolean;
  error: Error | AppError | null;
};

export default function PageFormDialog({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting,
  error,
}: PageFormDialogProps) {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);
  const { pageSchema } = usePageSchema();

  const form = useForm<PagesFormData>({
    resolver: zodResolver(pageSchema),
    defaultValues: { menuLabel: '', title: '' },
  });

  useErrorHandling({
    error,
    form,
    fieldMap: {
      PAGE_ALREADY_EXISTS: 'menuLabel',
      PAGE_NAME_ALREADY_EXISTS: 'menuLabel',
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      form.reset();
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = form.handleSubmit((data) => {
    onSubmit(data);
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('dialog.addTitle')}</DialogTitle>
        </DialogHeader>
        <Form form={form} onSubmit={handleSubmit}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('title')}</FormLabel>
                  <FormControl>
                    <Input
                      maxLength={255}
                      placeholder={t('titlePlaceholder')}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="menuLabel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('menuLabel')}</FormLabel>
                  <FormControl>
                    <Input
                      maxLength={100}
                      placeholder={t('menuLabelPlaceholder')}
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
                onClick={() => handleOpenChange(false)}
                disabled={isSubmitting}
              >
                {t('cancel')}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? t('saving') : t('create')}
              </Button>
            </DialogFooter>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
