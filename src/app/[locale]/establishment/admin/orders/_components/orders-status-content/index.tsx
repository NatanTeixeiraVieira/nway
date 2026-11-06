'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Icon } from '@/components/icon';
import { useOrdersStatus } from './orders-status-content';

export default function OrdersStatusContent() {
  const {
    t,
    form,
    handleSubmit,
    isDialogOpen,
    setIsDialogOpen,
    editingStatus,
    isNameLocked,
    isCancellationLocked,
    isCreating,
    isUpdating,
    isDeleting,
    isLoadingStatuses,
    filteredStatuses,
    searchTerm,
    currentPage,
    totalPages,
    startIndex,
    itemsPerPage,
    setSearchTerm,
    setCurrentPage,
    handleOpenCreateDialog,
    handleEdit,
    statusToDelete,
    setStatusToDelete,
    handleConfirmDelete,
    resetDialog,
  } = useOrdersStatus();

  if (isLoadingStatuses) {
    return (
      <div className="flex items-center justify-center p-8">
        <Icon name="Loader2" className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[26px] leading-none font-semibold tracking-[-0.035em]">
          {t('status.title')}
        </h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOpenCreateDialog}>
              <Icon name="Plus" className="size-4" />
              {t('status.newButton')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingStatus
                  ? t('status.dialog.editTitle')
                  : t('status.dialog.newTitle')}
              </DialogTitle>
            </DialogHeader>
            <Form form={form} onSubmit={handleSubmit}>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel required>{t('status.nameLabel')}</FormLabel>
                      <FormControl>
                        <Input
                          maxLength={100}
                          placeholder={t('status.namePlaceholder')}
                          disabled={isNameLocked}
                          {...field}
                        />
                      </FormControl>
                      {isNameLocked && (
                        <p className="text-sm text-muted-foreground">
                          {t('status.systemNameHint')}
                        </p>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel required>{t('status.descriptionLabel')}</FormLabel>
                      <FormControl>
                        <Input
                          maxLength={1000}
                          placeholder={t('status.descriptionPlaceholder')}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="color"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel required>{t('status.colorLabel')}</FormLabel>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={field.value}
                          onChange={field.onChange}
                          className="h-10 w-12 cursor-pointer rounded border"
                        />
                        <FormControl>
                          <Input
                            {...field}
                            maxLength={7}
                            placeholder={t('status.colorPlaceholder')}
                          />
                        </FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="allowCancellation"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5">
                        <FormLabel>
                          {t('status.allowCancellationLabel')}
                        </FormLabel>
                        <p className="text-sm text-muted-foreground">
                          {isCancellationLocked
                            ? t('status.finalCancellationHint')
                            : t('status.allowCancellationHint')}
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={isCancellationLocked}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={resetDialog}>
                    {t('status.cancel')}
                  </Button>
                  <Button type="submit" disabled={isCreating || isUpdating}>
                    {isCreating || isUpdating
                      ? t('status.saving')
                      : editingStatus
                        ? t('status.update')
                        : t('status.create')}
                  </Button>
                </DialogFooter>
              </div>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full ">
              <Icon name="Search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t('status.searchPlaceholder')}
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('status.table.status')}</TableHead>
                  <TableHead>{t('status.table.description')}</TableHead>
                  <TableHead>{t('status.table.cancellation')}</TableHead>
                  <TableHead className="text-right">
                    {t('status.table.actions')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStatuses.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-8 text-muted-foreground"
                    >
                      {t('status.emptyState')}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStatuses.map((status) => (
                    <TableRow key={status.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: status.color }}
                          />
                          <span className="font-medium">{status.name}</span>
                          {status.isSystem && (
                            <span className="text-xs text-muted-foreground">
                              {t('status.systemBadge')}
                            </span>
                          )}
                          {status.isFinal && (
                            <span className="text-xs text-muted-foreground">
                              {t('status.finalBadge')}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{status.description}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            status.allowCancellation ? 'default' : 'secondary'
                          }
                        >
                          {status.allowCancellation
                            ? t('status.yes')
                            : t('status.no')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(status)}
                          >
                            <Icon name="Pencil" className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setStatusToDelete(status)}
                            disabled={
                              isDeleting || status.isSystem || status.isFinal
                            }
                          >
                            <Icon name="Trash2" className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
              <span>
                {t('status.pagination.showingPrefix')} {startIndex + 1}{' '}
                {t('status.pagination.to')}{' '}
                {Math.min(startIndex + itemsPerPage, filteredStatuses.length)}{' '}
                {t('status.pagination.of')} {filteredStatuses.length}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  disabled={currentPage === 1}
                >
                  {t('status.pagination.previous')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((page) => Math.min(totalPages, page + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  {t('status.pagination.next')}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!statusToDelete}
        onOpenChange={(open) => {
          if (!open) setStatusToDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('status.deleteDialog.title')}</DialogTitle>
            <DialogDescription>
              {t('status.deleteDialog.description')}
            </DialogDescription>
          </DialogHeader>

          {statusToDelete && (
            <div className="rounded-md border bg-muted/30 px-3 py-2 text-sm">
              <span className="text-muted-foreground">
                {t('status.nameLabel')}:
              </span>{' '}
              <span className="font-medium">{statusToDelete.name}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setStatusToDelete(null)}
              disabled={isDeleting}
            >
              {t('status.cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
            >
              {isDeleting
                ? t('status.deleteDialog.deleting')
                : t('status.deleteDialog.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
