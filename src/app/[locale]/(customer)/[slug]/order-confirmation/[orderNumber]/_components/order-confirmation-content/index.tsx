'use client';

import Link from '@/components/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';
import { useOrderConfirmationContent } from './order-confirmation-content';

type Props = {
  slug: string;
  orderNumber: string;
};

export default function OrderConfirmationContent({
  slug,
  orderNumber,
}: Props) {
  const {
    t,
    isSaveDialogOpen,
    handleConfirmSaveAddress,
    handleDismissSaveAddress,
    isSavingDefault,
  } = useOrderConfirmationContent({ slug, orderNumber });

  return (
    <div className="mx-auto max-w-xl p-6">
      <Card className="items-center gap-6 p-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-green-500">
          <CheckCircle2 className="h-8 w-8 text-green-500" />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold">{t('title')}</h1>
          <p className="text-muted-foreground">{t('subtitle')}</p>
        </div>

        <div className="w-full rounded-lg bg-muted p-4 text-center">
          <p className="text-sm text-muted-foreground">
            {t('orderNumberLabel')}
          </p>
          <p className="text-xl font-bold">#{orderNumber}</p>
        </div>

        <div className="w-full space-y-2 rounded-lg bg-blue-50 p-4 text-left dark:bg-blue-950">
          <p className="font-semibold">{t('nextSteps.title')}</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>{t('nextSteps.orderSentToEstablishment')}</li>
            <li>{t('nextSteps.trackStatus')}</li>
            <li>{t('nextSteps.contactSupport')}</li>
          </ul>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={`/${slug}`}
            animated={false}
            className={cn(buttonVariants(), 'w-full')}
          >
            {t('continueShopping')}
          </Link>

          <Link
            href="/customer/settings"
            animated={false}
            className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
          >
            {t('viewMyOrders')}
          </Link>
        </div>
      </Card>

      <Dialog
        open={isSaveDialogOpen}
        onOpenChange={(open) => !open && handleDismissSaveAddress()}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('saveAddressModal.title')}</DialogTitle>
            <DialogDescription>
              {t('saveAddressModal.description')}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleDismissSaveAddress}
              disabled={isSavingDefault}
            >
              {t('saveAddressModal.cancel')}
            </Button>
            <Button
              type="button"
              onClick={handleConfirmSaveAddress}
              disabled={isSavingDefault}
            >
              {isSavingDefault
                ? t('saveAddressModal.saving')
                : t('saveAddressModal.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
