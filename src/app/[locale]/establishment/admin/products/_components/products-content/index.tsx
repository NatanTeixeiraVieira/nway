'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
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
import { useGetTranslations } from '@/i18n/get-translations';
import {
  Edit,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Plus,
  Search,
  Settings,
  Tag,
  Trash2,
} from 'lucide-react';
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
    isPromotionDialogOpen,
    productForPromotion,
    categories,
    isLoadingProducts,
    isCreating,
    isUpdating,
    isDeleting,
    isTogglingStatus,
    setEditingProduct,
    setSearchTerm,
    setStatusFilter,
    setCategoryFilter,
    setCurrentPage,
    setIsDialogOpen,
    setIsPromotionDialogOpen,
    handleSubmit,
    handleEdit,
    handleDelete,
    toggleStatus,
    openPromotionDialog,
    calculatePromotionalPrice,
  } = useProductsContent();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <Button
          onClick={() => {
            setEditingProduct(null);
            setIsDialogOpen(true);
          }}
          disabled={isCreating || isUpdating}
        >
          <Plus className="w-4 h-4 mr-2" />
          {t('newProduct')}
        </Button>
      </div>

      <ProductManageDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editingProduct={editingProduct}
        categories={categories}
        onSubmit={handleSubmit}
        isLoading={isCreating || isUpdating}
      />

      <Card>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as StatusFilter)}
            >
              <SelectTrigger>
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
              <SelectTrigger>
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
          </div>
          {isLoadingProducts ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              {t('loading')}
            </div>
          ) : products.length === 0 ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              {t('noProductsRegistered')}
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('table.product')}</TableHead>
                    <TableHead>{t('table.price')}</TableHead>
                    <TableHead>{t('table.categories')}</TableHead>
                    <TableHead>{t('table.status')}</TableHead>
                    <TableHead>{t('table.promotion')}</TableHead>
                    <TableHead className="text-right">{t('actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={product.images[0]} />
                            <AvatarFallback>
                              <ImageIcon className="h-6 w-6" />
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {product.description.length > 50
                                ? `${product.description.substring(0, 50)}...`
                                : product.description}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {product.images.length} imagem
                              {product.images.length !== 1 ? 's' : ''}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {product.promotion?.active ? (
                            <>
                              {product.promotion.showOldPrice && (
                                <div className="text-sm text-muted-foreground line-through">
                                  R$ {product.price.toFixed(2)}
                                </div>
                              )}
                              <div className="font-bold text-primary">
                                R${' '}
                                {calculatePromotionalPrice(
                                  product.price,
                                  product.promotion.type,
                                  product.promotion.discount,
                                ).toFixed(2)}
                              </div>
                            </>
                          ) : (
                            <div className="font-medium">
                              R$ {product.price.toFixed(2)}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {product.categories.map((catId) => {
                            const category = categories.find(
                              (c) => c.id === catId,
                            );
                            return category ? (
                              <Badge
                                key={catId}
                                variant="secondary"
                                className="text-xs"
                              >
                                {category.name}
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={product.active ? 'default' : 'secondary'}
                        >
                          {product.active
                            ? t('table.active')
                            : t('table.inactive')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {product.promotion?.active ? (
                          <Badge variant="destructive" className="text-xs">
                            {product.promotion.type === 'percentage'
                              ? `${product.promotion.discount}${t('promotion.discountPercentage')}`
                              : `R$ ${product.promotion.discount} ${t('promotion.discountValue')}`}
                          </Badge>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            {t('promotion.noPromotion')}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleStatus(product.id)}
                            disabled={
                              isTogglingStatus || isDeleting || isUpdating
                            }
                          >
                            {product.active ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openPromotionDialog(product)}
                            disabled={isUpdating || isDeleting}
                          >
                            <Tag className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(product)}
                            disabled={isUpdating || isDeleting}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                disabled={isDeleting || isUpdating}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  {t('deleteDialog.title')}
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  {t('deleteDialog.description')}
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>
                                  {t('cancel')}
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(product.id)}
                                  disabled={isDeleting}
                                >
                                  {isDeleting
                                    ? t('deleting')
                                    : t('deleteDialog.confirm')}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </>
          )}

          {/* Paginação */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                {t('showing')} {(currentPage - 1) * 10 + 1} {t('to')}{' '}
                {Math.min(currentPage * 10, totalProducts)} {t('of')}{' '}
                {totalProducts} {t('products')}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  {t('pagination.previous')}
                </Button>
                <span className="text-sm">
                  {t('showing')} {currentPage} {t('of')} {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  {t('pagination.next')}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Promoção Rápida */}
      <Dialog
        open={isPromotionDialogOpen}
        onOpenChange={setIsPromotionDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('promotion.title')}</DialogTitle>
          </DialogHeader>
          {productForPromotion && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <Avatar>
                  <AvatarImage src={productForPromotion.images[0]} />
                  <AvatarFallback>
                    <ImageIcon className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{productForPromotion.name}</div>
                  <div className="text-sm text-muted-foreground">
                    R$ {productForPromotion.price.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  {t('form.promotion')}
                </p>
                <Button
                  onClick={() => {
                    setIsPromotionDialogOpen(false);
                    handleEdit(productForPromotion);
                  }}
                  disabled={isUpdating}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  {t('form.enablePromotion')}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
