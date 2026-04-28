import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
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
import { Plus } from 'lucide-react';
import { MAX_PAGES } from '../../page';
import { usePageTabContent } from './page-tab-content';

type PageTabContentProps = {
  // isOpen: boolean;
  pagesNumber: number;
  // onOpenChange: (open: boolean) => void;
};

export default function PageTabContent({ pagesNumber }: PageTabContentProps) {
  const {
    form,
    isDialogOpen,
    isCreating,
    setIsDialogOpen,
    handleResetDialog,
    t,
    handleSubmit,
  } = usePageTabContent();

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button disabled={pagesNumber >= MAX_PAGES}>
          <Plus className="w-4 h-4 mr-2" />
          Criar Página
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar página</DialogTitle>
        </DialogHeader>
        <Form form={form} onSubmit={handleSubmit}>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('title')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('titlePlaceholder')} {...field} />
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
                  <FormLabel>{t('menuLabel')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('menuLablePlaceholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleResetDialog}
                disabled={isCreating}
              >
                {t('cancel')}
              </Button>
              <Button type="submit" disabled={isCreating}>
                {isCreating ? t('saving') : t('create')}
              </Button>
            </DialogFooter>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
