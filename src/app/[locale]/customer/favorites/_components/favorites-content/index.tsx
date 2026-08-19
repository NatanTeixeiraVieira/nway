'use client';

import ProductCard from '@/app/[locale]/(customer)/[slug]/_components/catalog-content/product-card';
import { TranslationCustomerStorefrontConstants } from '@/app/[locale]/(customer)/[slug]/_constants/translation';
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
import { PageHeading } from '@/components/page-heading';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetTranslations } from '@/i18n/get-translations';
import EmptyFavorites from '../empty-favorites';
import { useFavoritesContent } from './favorites-content';

export default function FavoritesContent() {
  const {
    t,
    items,
    meta,
    isLoading,
    handlePageChange,
    handleRemove,
    handleProductClick,
    handleAddToCart,
    conflictProduct,
    setConflictProduct,
    handleConfirmReplace,
  } = useFavoritesContent();

  const tStorefront = useGetTranslations(
    TranslationCustomerStorefrontConstants.path,
  );

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-8 py-11">
      <PageHeading
        eyebrow={t('itemsCount').replace(
          '{count}',
          String(meta?.totalItems ?? 0),
        )}
        title={t('title')}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-80 w-full rounded-xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyFavorites t={t} />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <ProductCard
                key={item.id}
                product={{
                  ...item,
                  isFavorited: true,
                  showOriginalPrice: false,
                }}
                t={tStorefront}
                onAddToCart={handleAddToCart}
                onClick={() =>
                  handleProductClick(item.establishmentSlug, item.id)
                }
                favoriteButton={{
                  icon: 'x',
                  onToggle: (product) => handleRemove(product.id),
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

      <AlertDialog
        open={conflictProduct !== null}
        onOpenChange={(open) => !open && setConflictProduct(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {tStorefront('catalog.replaceCartTitle')}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {tStorefront('catalog.replaceCartDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {tStorefront('catalog.replaceCartCancel')}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReplace}>
              {tStorefront('catalog.replaceCartConfirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
