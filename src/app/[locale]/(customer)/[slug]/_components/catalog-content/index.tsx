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
import { Icon } from '@/components/icon';
import { PageHeading } from '@/components/page-heading';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { useCatalog } from './catalog-content';
import CatalogFilters from './catalog-filters';
import ProductCard from './product-card';

type Props = {
  slug: string;
  isAuthenticated: boolean;
};

export default function CatalogContent({ slug, isAuthenticated }: Props) {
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
  } = useCatalog({ slug, isAuthenticated });

  return (
    <div className="mx-auto max-w-[1240px] px-8 py-11">
      <div className="flex min-w-0 flex-col gap-6">
        <PageHeading
          eyebrow={t('catalog.resultsCount').replace(
            '{count}',
            String(meta?.totalItems ?? 0),
          )}
          title={t('catalog.title')}
          className="items-end"
          action={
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
          }
        />

        <CatalogFilters
          t={t}
          categories={categories}
          categoryId={categoryId}
          onCategoryChange={handleCategoryChange}
          priceRange={priceRange ?? null}
          priceDraft={priceDraft}
          onPriceDraftChange={setPriceDraft}
        />

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-80 w-full rounded-xl" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-card text-muted-foreground flex flex-col items-center justify-center rounded-xl border py-20 text-center">
            <Icon name="Package" className="mb-4 size-12 opacity-40" />
            <p className="text-lg font-medium">{t('catalog.emptyState')}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
