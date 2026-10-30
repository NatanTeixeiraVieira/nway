'use client';

import {
  DataPanel,
  DataPanelBody,
  DataPanelFilters,
  DataPanelFooter,
} from '@/components/data-panel';
import { PageHeading } from '@/components/page-heading';
import { SearchField } from '@/components/search-field';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EditLockBadge } from '@/components/edit-lock-badge';
import { Icon } from '@/components/icon';
import { useGetTranslations } from '@/i18n/get-translations';
import { formatCurrency } from '@/utils/format-currency';
import { TranslationAdminProductsConstants } from '../../_constants/translation';
import ProductManageDialog from '../products-manage-dialog';
import { StatusFilter, useProductsContent } from './products-content';

export default function ProductsContent() {
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  const {
    products,
    totalProducts,
    searchTerm,
    statusFilter,
    categoryFilter,
    currentPage,
    totalPages,
    isDialogOpen,
    editingProduct,
    categories,
    isLoadingProducts,
    isCreating,
    isUpdating,
    mutationError,
    setEditingProduct,
    setSearchTerm,
    setStatusFilter,
    setCategoryFilter,
    setCurrentPage,
    setIsDialogOpen,
    handleSubmit,
    handleEdit,
    calculatePromotionalPrice,
  } = useProductsContent();

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        eyebrow={`${totalProducts} ${t('products')}`}
        title={t('title')}
        action={
          <Button
            onClick={() => {
              setEditingProduct(null);
              setIsDialogOpen(true);
            }}
            disabled={isCreating || isUpdating}
          >
            <Icon name="Plus" className="size-4" />
            {t('newProduct')}
          </Button>
        }
      />

      <ProductManageDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editingProductId={editingProduct}
        categories={categories}
        onSubmit={handleSubmit}
        isLoading={isCreating || isUpdating}
        error={mutationError}
      />

      <DataPanel>
        <DataPanelFilters>
            <SearchField
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as StatusFilter)}
            >
              <SelectTrigger className="w-full sm:w-52">
                <SelectValue placeholder={t('filters.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('filters.allStatus')}</SelectItem>
                <SelectItem value="active">{t('filters.active')}</SelectItem>
                <SelectItem value="inactive">
                  {t('filters.inactive')}
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-56">
                <SelectValue placeholder={t('filters.category')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {t('filters.allCategories')}
                </SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
        </DataPanelFilters>

        <DataPanelBody>
          {isLoadingProducts ? (
            <div className="text-muted-foreground flex items-center justify-center py-14">
              {t('loading')}
            </div>
          ) : products.length === 0 ? (
            <div className="text-muted-foreground flex items-center justify-center py-14">
              {t('noProductsRegistered')}
            </div>
          ) : (
            <>
              <Table className="[&_tbody_tr:nth-child(even)]:bg-zebra">
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-0">{t('table.product')}</TableHead>
                    <TableHead>{t('table.price')}</TableHead>
                    <TableHead>{t('table.categories')}</TableHead>
                    <TableHead>{t('table.status')}</TableHead>
                    <TableHead>{t('table.promotion')}</TableHead>
                    <TableHead className="pr-0 text-right">
                      {t('actions')}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="pl-0">
                        <div className="flex items-center gap-3.5">
                          <Avatar className="size-12 rounded-md">
                            <AvatarImage src={product.mainImageUrl} />
                            <AvatarFallback className="rounded-md">
                              <Icon name="Image" className="text-muted-foreground size-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex max-w-[340px] min-w-0 flex-col gap-0.5">
                            <span className="text-[14.5px] font-medium">
                              {product.name}
                            </span>
                            <span className="text-muted-foreground-soft truncate text-[12.5px]">
                              {product.description &&
                              product.description?.length > 50
                                ? `${product.description.substring(0, 50)}...`
                                : product.description}
                            </span>
                            <span className="text-muted-foreground-soft text-xs">
                              {product.imagesQuantity} imagem
                              {product.imagesQuantity !== 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          {product.promotion?.inEffect ? (
                            <>
                              {product.promotion.showOriginal && (
                                <span className="text-muted-foreground-soft text-[12.5px] line-through">
                                  {formatCurrency(product.price)}
                                </span>
                              )}
                              <span className="text-primary-strong text-base font-semibold tracking-[-0.025em]">
                                {formatCurrency(
                                  calculatePromotionalPrice(
                                    product.price,
                                    product.promotion.type,
                                    product.promotion.value,
                                  ),
                                )}
                              </span>
                            </>
                          ) : (
                            <span className="text-base font-semibold tracking-[-0.025em]">
                              {formatCurrency(product.price)}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {product.categories.map((category) => (
                            <Badge key={category.id} variant="neutral">
                              {category.name}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col items-start gap-1">
                          <Badge
                            variant={product.active ? 'success' : 'neutral'}
                            className="gap-2"
                          >
                            <span
                              className={
                                product.active
                                  ? 'bg-success size-1.5 rounded-full'
                                  : 'bg-muted-foreground-soft size-1.5 rounded-full'
                              }
                            />
                            {product.active
                              ? t('table.active')
                              : t('table.inactive')}
                          </Badge>
                          {product.editingBy && (
                            <EditLockBadge
                              holderName={product.editingBy.name}
                            />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {product.promotion?.active ? (
                          <Badge variant="promo">
                            {product.promotion.type === 'percent'
                              ? `${product.promotion.value}${t('promotion.discountPercentage')}`
                              : `R$ ${product.promotion.value} ${t('promotion.discountValue')}`}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground-soft text-sm">
                            {t('promotion.noPromotion')}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="pr-0 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(product.id)}
                            disabled={isUpdating}
                          >
                            <Icon name="Pencil" className="h-4 w-4" />
                          </Button>
                          {/* <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                disabled={isTogglingStatus || isUpdating}
                              >
                                {product.active ? (
                                  <PowerOff className="w-4 h-4" />
                                ) : (
                                  <Power className="w-4 h-4" />
                                )}
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  {t('statusDialog.title')}
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  {t('statusDialog.description')}
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>
                                  {t('cancel')}
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => toggleStatus(product.id)}
                                  disabled={isTogglingStatus}
                                >
                                  {isTogglingStatus
                                    ? t('deleting')
                                    : t('statusDialog.confirm')}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog> */}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </>
          )}

        </DataPanelBody>

        {totalPages > 1 && (
          <DataPanelFooter>
            <span className="text-muted-foreground-soft text-[13px]">
              {t('showing')} {(currentPage - 1) * 10 + 1} {t('to')}{' '}
              {Math.min(currentPage * 10, totalProducts)} {t('of')}{' '}
              {totalProducts} {t('products')}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <Icon name="ChevronLeft" className="size-3.5" />
                {t('pagination.previous')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="border-accent-border text-accent-foreground font-semibold"
              >
                {t('pagination.next')}
                <Icon name="ChevronRight" className="size-3.5" />
              </Button>
            </div>
          </DataPanelFooter>
        )}
      </DataPanel>
    </div>
  );
}
