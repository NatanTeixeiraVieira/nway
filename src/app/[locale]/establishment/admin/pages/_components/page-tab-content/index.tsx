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
import { MAX_PAGES } from '../../page';
import PageFormDialog from '../page-form-dialog';
import SortablePageCard from '../sortable-page-card';
import { usePageTabContent } from './page-tab-content';

export default function PageTabContent() {
  const {
    isDialogOpen,
    isCreating,
    createError,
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
    t,
    handleCreateSubmit,
    handleToggleActive,
  } = usePageTabContent();

  return (
    <>
      <div className="flex justify-end">
        <Button
          disabled={isLoadingPages || pagesNumber >= MAX_PAGES}
          onClick={() => setIsDialogOpen(true)}
        >
          <Icon name="Plus" className="w-4 h-4 mr-2" />
          {t('createButton')}
        </Button>
      </div>

      <PageFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleCreateSubmit}
        isSubmitting={isCreating}
        error={createError}
      />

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
