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
} from '@/components/ui/alert-dialog';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Package } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCatalog } from './catalog-content';
import FiltersSidebar from './filters-sidebar';
import ProductCard from './product-card';

type Props = {
  slug: string;
};

export default function CatalogContent({ slug }: Props) {
  const router = useRouter();
  const {
    t,
    categoryId,
    sortBy,
    categories,
    priceRange,
    priceDraft,
    setPriceDraft,
    products,
    meta,
    isLoading,
    handleCategoryChange,
    handleSortChange,
    handlePageChange,
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
    handleToggleFavorite,
  } = useCatalog({ slug });

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 md:grid-cols-[280px_1fr]">
      <FiltersSidebar
        t={t}
        categories={categories}
        categoryId={categoryId}
        onCategoryChange={handleCategoryChange}
        priceRange={priceRange ?? null}
        priceDraft={priceDraft}
        onPriceDraftChange={setPriceDraft}
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{t('catalog.title')}</h1>
            <p className="text-sm text-muted-foreground">
              {t('catalog.resultsCount').replace(
                '{count}',
                String(meta?.totalItems ?? 0),
              )}
            </p>
          </div>

          <Select value={sortBy || undefined} onValueChange={handleSortChange}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder={t('catalog.sort.placeholder')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price_asc">
                {t('catalog.sort.priceAsc')}
              </SelectItem>
              <SelectItem value="price_desc">
                {t('catalog.sort.priceDesc')}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-80 w-full" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
            <Package className="mb-4 h-12 w-12 opacity-50" />
            <p className="text-lg font-medium">{t('catalog.emptyState')}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  t={t}
                  onAddToCart={handleAddToCart}
                  onClick={() => router.push(`/${slug}/product/${product.id}`)}
                  favoriteButton={{
                    icon: 'heart',
                    isFavorited: product.isFavorited,
                    onToggle: handleToggleFavorite,
                  }}
                />
              ))}
            </div>

            {meta && meta.totalPages > 1 && (
              <Pagination>
                <PaginationContent>
                  <PaginationPrevious
                    onClick={() =>
                      handlePageChange(Math.max(1, meta.currentPage - 1))
                    }
                    className={
                      meta.currentPage === 1
                        ? 'pointer-events-none opacity-50'
                        : ''
                    }
                  />
                  {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(
                    (pageNumber) => (
                      <PaginationItem key={pageNumber}>
                        <PaginationLink
                          onClick={() => handlePageChange(pageNumber)}
                          isActive={meta.currentPage === pageNumber}
                        >
                          {pageNumber}
                        </PaginationLink>
                      </PaginationItem>
                    ),
                  )}
                  <PaginationNext
                    onClick={() =>
                      handlePageChange(
                        Math.min(meta.totalPages, meta.currentPage + 1),
                      )
                    }
                    className={
                      meta.currentPage === meta.totalPages
                        ? 'pointer-events-none opacity-50'
                        : ''
                    }
                  />
                </PaginationContent>
              </Pagination>
            )}
          </>
        )}
      </div>

      <AlertDialog
        open={conflictProduct !== null}
        onOpenChange={(open) => !open && setConflictProduct(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('catalog.replaceCartTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('catalog.replaceCartDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t('catalog.replaceCartCancel')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReplace}>
              {t('catalog.replaceCartConfirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
