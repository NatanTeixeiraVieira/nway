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
import { PageHeading } from '@/components/page-heading';
import { Skeleton } from '@/components/ui/skeleton';
import CartItemRow from '../cart-item-row';
import EmptyCart from '../empty-cart';
import OrderSummary from '../order-summary';
import { useCartContent } from './cart-content';

export default function CartContent() {
  const {
    t,
    cart,
    isLoadingCart,
    hasAddresses,
    deliveryQuote,
    isLoadingDeliveryQuote,
    handleIncrease,
    handleDecrease,
    handleRequestRemove,
    handleConfirmRemove,
    handleSaveAnswers,
    isSavingAnswers,
    itemToRemove,
    setItemToRemove,
    isRemoving,
  } = useCartContent();

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-7 px-8 py-10">
      <PageHeading
        eyebrow={
          cart?.establishment
            ? `${cart.itemCount} · ${cart.establishment.name}`
            : undefined
        }
        title={t('title')}
      />

      {isLoadingCart ? (
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      ) : !cart || cart.items.length === 0 ? (
        <EmptyCart t={t} />
      ) : (
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_380px]">
          <div className="bg-card divide-y overflow-hidden rounded-xl border">
            {cart.items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                t={t}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRequestRemove={handleRequestRemove}
                onSaveAnswers={handleSaveAnswers}
                isSavingAnswers={isSavingAnswers}
              />
            ))}
          </div>

          <OrderSummary
            establishmentSlug={cart.establishment!.slug}
            t={t}
            subtotal={cart.subtotal}
            hasAddresses={hasAddresses}
            deliveryQuote={deliveryQuote}
            isLoadingDeliveryQuote={isLoadingDeliveryQuote}
          />
        </div>
      )}

      <AlertDialog
        open={itemToRemove !== null}
        onOpenChange={(open) => !open && setItemToRemove(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('items.removeConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('items.removeConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isRemoving}>
              {t('items.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmRemove}
              disabled={isRemoving}
            >
              {t('items.remove')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
