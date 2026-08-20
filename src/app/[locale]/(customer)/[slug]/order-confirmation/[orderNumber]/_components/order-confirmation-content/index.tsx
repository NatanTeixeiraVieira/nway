'use client';

import { Icon } from '@/components/icon';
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
    <div className="mx-auto max-w-xl px-8 py-11">
      <Card className="items-center gap-5 p-8 text-center">
        <div className="bg-success-muted flex size-14 items-center justify-center rounded-xl">
          <Icon name="CheckCircle2" className="text-success-foreground size-7" />
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="text-[26px] leading-tight font-semibold tracking-[-0.035em]">
            {t('title')}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        <div className="bg-secondary flex w-full flex-col gap-1 rounded-lg px-4 py-4 text-center">
          <span className="eyebrow-label">{t('orderNumberLabel')}</span>
          <span className="text-primary-strong text-[28px] leading-none font-semibold tracking-[-0.035em]">
            #{orderNumber}
          </span>
        </div>

        <div className="border-accent-border bg-accent-subtle flex w-full flex-col gap-2 rounded-lg border p-4.5 text-left">
          <p className="text-sm font-semibold">{t('nextSteps.title')}</p>
          <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed">
            <li>{t('nextSteps.orderSentToEstablishment')}</li>
            <li>{t('nextSteps.trackStatus')}</li>
            <li>{t('nextSteps.contactSupport')}</li>
          </ul>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={`/${slug}`}
            animated={false}
            className={cn(buttonVariants(), 'h-11 w-full rounded-lg opacity-100')}
          >
            {t('continueShopping')}
          </Link>

          <Link
            href="/customer/settings"
            animated={false}
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'h-11 w-full rounded-lg opacity-100',
            )}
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
