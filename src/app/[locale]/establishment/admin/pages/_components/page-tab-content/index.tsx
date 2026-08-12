import { Button } from '@/components/ui/button';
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
import { Plus } from 'lucide-react';
import { MAX_PAGES } from '../../page';
import SortablePageCard from '../sortable-page-card';
import { usePageTabContent } from './page-tab-content';

export default function PageTabContent() {
  const {
    form,
    isDialogOpen,
    isCreating,
    pagesNumber,
    pages,
    isLoadingPages,
    isDeleteDialogOpen,
    isDeleting,
    pageToDelete,
    handleConfirmDelete,
    handleDeleteClick,
    setIsDeleteDialogOpen,
    setIsDialogOpen,
    handleResetDialog,
    t,
    handleSubmit,
    handleToggleActive,
  } = usePageTabContent();

  return (
    <>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button disabled={isLoadingPages || pagesNumber >= MAX_PAGES}>
            <Plus className="w-4 h-4 mr-2" />
            {t('createButton')}
          </Button>
        </DialogTrigger>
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
                      <Input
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

      <ul className="grid gap-4 mt-4">
        {pages?.items.map((page) => (
          <SortablePageCard
            page={page}
            onDelete={handleDeleteClick}
            onToggleActive={handleToggleActive}
            key={page.id}
          />
        ))}
      </ul>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('deleteDialog.title')}</DialogTitle>
            <DialogDescription>
              {t('deleteDialog.description')}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              {t('cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting || !pageToDelete}
            >
              {isDeleting ? t('deleting') : t('deleteDialog.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
