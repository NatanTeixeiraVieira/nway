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
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">{t('title')}</h1>

      {isLoadingCart ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
          <Skeleton className="h-72 w-full" />
        </div>
      ) : !cart || cart.items.length === 0 ? (
        <EmptyCart t={t} />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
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
