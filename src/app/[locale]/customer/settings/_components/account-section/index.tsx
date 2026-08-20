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
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/icon';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAccountSection } from './account-section';

export default function AccountSection() {
  const { t, dialogOpen, setDialogOpen, handleDeactivate, isPending } =
    useAccountSection();

  return (
    <>
      <Card className="border-orange-200 dark:border-orange-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
            <Icon name="AlertTriangle" className="h-5 w-5" />
            {t('account.deactivateTitle')}
          </CardTitle>
          <CardDescription>{t('account.deactivateDescription')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
            <h4 className="font-medium mb-2">{t('account.warningTitle')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• {t('account.warningItem1')}</li>
              <li>• {t('account.warningItem2')}</li>
              <li>• {t('account.warningItem3')}</li>
            </ul>
          </div>
          <Button
            variant="outline"
            className="border-orange-300 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950/20"
            onClick={() => setDialogOpen(true)}
          >
            <Icon name="UserX" className="h-4 w-4 mr-2" />
            {t('account.deactivateButton')}
          </Button>
        </CardContent>
      </Card>

      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Icon name="AlertTriangle" className="h-5 w-5 text-orange-600" />
              {t('deactivateDialog.title')}
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-3">
              <p>{t('deactivateDialog.descriptionMain')}</p>
              <p className="font-medium">
                {t('deactivateDialog.descriptionSecondary')}
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('deactivateDialog.cancel')}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => handleDeactivate()}
              disabled={isPending}
              className="bg-orange-600 hover:bg-orange-700"
            >
              {t('deactivateDialog.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
