'use client';

import {
  DataPanel,
  DataPanelBody,
  DataPanelFilters,
  DataPanelFooter,
} from '@/components/data-panel';
import { PageHeading } from '@/components/page-heading';
import { SearchField } from '@/components/search-field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { Icon } from '@/components/icon';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/utils/format-currency';
import { useCategories } from './categories-content';

export default function CategoriesContent() {
  const {
    form,
    handleSubmit,
    isSubmitting,
    isDialogOpen,
    setIsDialogOpen,
    editingCategory,
    reorderingCategory,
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
    hasUnsavedProductChanges,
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
    handleOpenProductsDialog,
    isReorderProductDialogOpen,
    setIsReorderProductDialogOpen,
    produtosDraggedOrder,
    draggedProductItem,
    handleProductDragStart,
    handleProductDragOver,
    handleProductDrop,
    salvarOrdemProdutos,
    cancelarOrdemProdutos,
    // removerProdutoDaCategoria,
    // adicionarProdutoNaCategoria,
    getProdutosDisponiveis,
    isUpdatingProductOrder,
    isLoadingCategoryProducts,
    isLoadingProducts,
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
    <div className="flex flex-col gap-8">
      {/* ── Header + Create dialog ────────────────────────────────────────── */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <PageHeading
          size="lg"
          eyebrow={`${filteredAndSortedCategories.length} ${t('categories')}`}
          title={t('title')}
          action={
            <DialogTrigger asChild>
              <Button onClick={resetDialog}>
                <Icon name="Plus" className="size-4" />
                {t('newCategory')}
              </Button>
            </DialogTrigger>
          }
        />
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
                      <FormLabel required>{t('categoryName')}</FormLabel>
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

      {/* ── Delete confirmation dialog ────────────────────────────────────── */}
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

      {/* ── Unsaved category-order banner ─────────────────────────────────── */}
      {hasUnsavedChanges && (
        <div className="border-accent-border bg-accent-subtle flex flex-wrap items-center gap-3.5 rounded-lg border px-4.5 py-3.5">
          <Icon name="CircleAlert" className="text-primary size-[17px] shrink-0" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold">{t('unsavedChanges')}</span>
            <span className="text-muted-foreground text-[13px]">
              {t('orderChangedMessage')}
            </span>
          </div>
          <div className="ml-auto flex gap-2">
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
              <Icon name="Save" className="size-4" />
              {isUpdatingOrder ? t('saving') : t('saveOrder')}
            </Button>
          </div>
        </div>
      )}

      {/* ── Categories table ──────────────────────────────────────────────── */}
      <DataPanel>
        <DataPanelFilters>
          <SearchField
            placeholder={t('searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </DataPanelFilters>
        <DataPanelBody>
            <Table className="[&_tbody_tr:nth-child(even)]:bg-zebra">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[110px] pl-0">{t('order')}</TableHead>
                  <TableHead>
                    <Button
                      variant="ghost"
                      onClick={() => handleSort('name')}
                      className={cn(
                        'h-auto p-0 text-[10.5px] font-semibold tracking-[0.13em] uppercase hover:bg-transparent',
                        sortConfig?.key === 'name'
                          ? 'text-foreground'
                          : 'text-muted-foreground',
                      )}
                    >
                      {t('name')}
                      <Icon
                        name={
                          sortConfig?.key !== 'name'
                            ? 'ArrowUpDown'
                            : sortConfig.direction === 'asc'
                              ? 'ArrowUp'
                              : 'ArrowDown'
                        }
                        className="ml-1.5 size-3.5"
                      />
                    </Button>
                  </TableHead>
                  <TableHead className="pr-0 text-right">
                    {t('actions')}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedCategories.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="py-14 text-center">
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
                      <TableCell className="pl-0">
                        <div className="flex items-center gap-3">
                          {!searchTerm && !sortConfig && (
                            <Icon name="GripVertical" className="text-muted-foreground-soft size-4" />
                          )}
                          <span className="bg-secondary text-muted-foreground flex size-[26px] items-center justify-center rounded-sm text-[12.5px] font-semibold">
                            {category.position}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-[14.5px] font-medium">
                        {category.name}
                      </TableCell>
                      <TableCell className="pr-0 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="xs"
                            onClick={() => handleOpenProductsDialog(category)}
                          >
                            <Icon name="List" className="size-3.5 opacity-60" />
                            {t('products.manageButton')}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(category)}
                            disabled={isDeleting}
                          >
                            <Icon name="Pencil" className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRequestDelete(category)}
                            disabled={isDeleting}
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
        </DataPanelBody>

          {totalPages > 1 && (
            <DataPanelFooter>
              <span className="text-muted-foreground-soft text-[13px]">
                {t('showing')} {startIndex + 1} {t('to')}{' '}
                {Math.min(
                  startIndex + itemsPerPage,
                  filteredAndSortedCategories.length,
                )}{' '}
                {t('of')} {filteredAndSortedCategories.length} {t('categories')}
              </span>
              <Pagination className="mx-0 w-auto justify-end">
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
            </DataPanelFooter>
          )}
      </DataPanel>

      {/* ── Products reorder dialog ───────────────────────────────────────── */}
      <Dialog
        open={!!isReorderProductDialogOpen}
        onOpenChange={setIsReorderProductDialogOpen}
      >
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Icon name="Package" className="h-5 w-5" />
              {reorderingCategory?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Unsaved product-order banner */}
            {hasUnsavedProductChanges && (
              <div className="border-accent-border bg-accent-subtle rounded-lg border px-4.5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-semibold">
                      {t('products.unsavedChanges')}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={cancelarOrdemProdutos}
                        disabled={isUpdatingProductOrder}
                      >
                        {t('products.cancel')}
                      </Button>
                      <Button
                        size="sm"
                        onClick={salvarOrdemProdutos}
                        disabled={isUpdatingProductOrder}
                      >
                        {isUpdatingProductOrder ? (
                          <Icon name="Loader2" className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Icon name="Save" className="h-4 w-4 mr-2" />
                        )}
                        {t('products.saveOrder')}
                      </Button>
                    </div>
                  </div>
              </div>
            )}

            <Tabs defaultValue="produtos-categoria" className="w-full">
              <TabsContent value="produtos-categoria" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t('products.dialogTitle')}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {t('products.dragInstructions')}
                    </p>
                  </CardHeader>
                  <CardContent>
                    {isLoadingCategoryProducts ? (
                      <div className="flex items-center justify-center py-8">
                        <Icon name="Loader2" className="h-6 w-6 animate-spin text-muted-foreground" />
                      </div>
                    ) : produtosDraggedOrder.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Icon name="Package" className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>{t('products.noProducts')}</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {produtosDraggedOrder.map((produto) => (
                          <div
                            key={produto.id}
                            draggable
                            onDragStart={(e) =>
                              handleProductDragStart(e, produto.id)
                            }
                            onDragOver={handleProductDragOver}
                            onDrop={(e) => handleProductDrop(e, produto.id)}
                            className={`flex cursor-move items-center gap-4 rounded-lg border p-4 transition-opacity hover:bg-secondary/60 ${
                              draggedProductItem === produto.id
                                ? 'opacity-50'
                                : ''
                            }`}
                          >
                            <Icon name="GripVertical" className="text-muted-foreground-soft size-4 shrink-0" />
                            <div className="size-12 shrink-0 overflow-hidden rounded-md border">
                              <Image
                                width={48}
                                height={48}
                                src={produto.mainImageUrl}
                                alt={produto.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="truncate text-[14.5px] font-medium">
                                {produto.name}
                              </h4>
                              <p className="text-muted-foreground-soft text-[12.5px]">
                                {formatCurrency(produto.price)}
                              </p>
                            </div>
                            <Badge
                              variant={produto.active ? 'success' : 'neutral'}
                              className="shrink-0"
                            >
                              {produto.active
                                ? t('products.status.active')
                                : t('products.status.inactive')}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
