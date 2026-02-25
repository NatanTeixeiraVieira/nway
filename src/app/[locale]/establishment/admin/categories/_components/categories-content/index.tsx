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
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ArrowUpDown,
  Edit,
  GripVertical,
  Plus,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { useCategories } from './categories-content';

export default function CategoriesContent() {
  const {
    form,
    handleSubmit,
    isSubmitting,
    isDialogOpen,
    setIsDialogOpen,
    editingCategory,
    resetDialog,
    isLoadingCategories,
    paginatedCategories,
    searchTerm,
    setSearchTerm,
    sortConfig,
    handleSort,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    itemsPerPage,
    filteredAndSortedCategories,
    draggedItem,
    hasUnsavedChanges,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleSaveOrder,
    handleCancelOrder,
    isUpdatingOrder,
    handleEdit,
    handleRequestDelete,
    handleConfirmDelete,
    isDeleting,
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    categoryToDelete,
    resetDeleteDialog,
    t,
  } = useCategories();

  if (isLoadingCategories) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">{t('loading')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t('title')}</h1>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetDialog}>
              <Plus className="h-4 w-4 mr-2" />
              {t('newCategory')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? t('editCategory') : t('newCategory')}
              </DialogTitle>
            </DialogHeader>
            <Form form={form} onSubmit={handleSubmit}>
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('categoryName')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t('categoryNamePlaceholder')}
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
                    onClick={resetDialog}
                    disabled={isSubmitting}
                  >
                    {t('cancel')}
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting
                      ? t('saving')
                      : editingCategory
                        ? t('update')
                        : t('create')}
                  </Button>
                </DialogFooter>
              </div>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Dialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!open) resetDeleteDialog();
          else setIsDeleteDialogOpen(true);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('deleteDialog.title')}</DialogTitle>
            <DialogDescription>
              {t('deleteDialog.description')}
            </DialogDescription>
          </DialogHeader>

          {categoryToDelete && (
            <div className="rounded-md border bg-muted/30 px-3 py-2 text-sm">
              <span className="text-muted-foreground">
                {t('categoryName')}:
              </span>{' '}
              <span className="font-medium">{categoryToDelete.name}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={resetDeleteDialog}
              disabled={isDeleting}
            >
              {t('cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting || !categoryToDelete}
            >
              {isDeleting ? t('deleting') : t('deleteDialog.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {hasUnsavedChanges && (
        <Card className="border-warning">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="bg-warning/10">
                  {t('unsavedChanges')}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {t('orderChangedMessage')}
                </span>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancelOrder}
                  disabled={isUpdatingOrder}
                >
                  {t('cancel')}
                </Button>
                <Button
                  size="sm"
                  onClick={handleSaveOrder}
                  disabled={isUpdatingOrder}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isUpdatingOrder ? t('saving') : t('saveOrder')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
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
                  <TableHead className="w-[50px]">{t('order')}</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('name')}
                      className="h-auto p-0 font-medium"
                    >
                      {t('name')}
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  {/* <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('createdAt')}
                      className="h-auto p-0 font-medium"
                    >
                      {t('creationDate')}
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead> */}
                  <TableHead className="text-right">{t('actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedCategories.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8">
                      <div className="text-muted-foreground">
                        {searchTerm
                          ? t('noCategoriesFound')
                          : t('noCategoriesRegistered')}
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedCategories.map((category) => (
                    <TableRow
                      key={category.id}
                      draggable={!searchTerm && !sortConfig}
                      onDragStart={(e) => handleDragStart(e, category.id)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, category.id)}
                      className={`${
                        draggedItem === category.id ? 'opacity-50' : ''
                      } ${!searchTerm && !sortConfig ? 'cursor-move' : ''}`}
                    >
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {!searchTerm && !sortConfig && (
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {category.name}
                      </TableCell>
                      {/* <TableCell>
                        {new Date(category.createdAt).toLocaleDateString(
                          'pt-BR',
                        )}
                      </TableCell> */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(category)}
                            disabled={isDeleting}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRequestDelete(category)}
                            disabled={isDeleting}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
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
            <div className="flex items-center justify-between pt-4">
              <div className="text-sm text-muted-foreground">
                {t('showing')} {startIndex + 1} {t('to')}{' '}
                {Math.min(
                  startIndex + itemsPerPage,
                  filteredAndSortedCategories.length,
                )}{' '}
                {t('of')} {filteredAndSortedCategories.length} {t('categories')}
              </div>
              <Pagination>
                <PaginationContent>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className={
                      currentPage === 1 ? 'pointer-events-none opacity-50' : ''
                    }
                  />
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          onClick={() => setCurrentPage(page)}
                          isActive={currentPage === page}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ),
                  )}
                  <PaginationNext
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    className={
                      currentPage === totalPages
                        ? 'pointer-events-none opacity-50'
                        : ''
                    }
                  />
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
