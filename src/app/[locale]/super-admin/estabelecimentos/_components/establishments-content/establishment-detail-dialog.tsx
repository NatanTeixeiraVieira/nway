import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Translator } from '@/types/validations';
import { Loader2 } from 'lucide-react';
import { EstablishmentDetail, EstablishmentListItem } from '../../_types/establishment';

const formatDate = (value: string) => new Date(value).toLocaleDateString('pt-BR');

type Props = {
  establishment: EstablishmentListItem | null;
  detail?: EstablishmentDetail;
  isLoading: boolean;
  onOpenChange: (open: boolean) => void;
  t: Translator;
};

export function EstablishmentDetailDialog({
  establishment,
  detail,
  isLoading,
  onOpenChange,
  t,
}: Props) {
  return (
    <Dialog open={!!establishment} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('detailDialog.title')}</DialogTitle>
        </DialogHeader>

        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        )}

        {detail && !isLoading && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2">
              <span className="font-medium text-muted-foreground">
                {t('table.name')}
              </span>
              <span>{detail.name}</span>
              <span className="font-medium text-muted-foreground">
                {t('table.email')}
              </span>
              <span>{detail.email ?? '-'}</span>
              <span className="font-medium text-muted-foreground">
                {t('table.cnpj')}
              </span>
              <span>{detail.cnpj}</span>
              <span className="font-medium text-muted-foreground">
                {t('table.createdAt')}
              </span>
              <span>{formatDate(detail.createdAt)}</span>
              <span className="font-medium text-muted-foreground">
                {t('table.status')}
              </span>
              <span>
                <Badge
                  className={
                    detail.suspended
                      ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
                      : ''
                  }
                  variant={detail.suspended ? 'outline' : 'default'}
                >
                  {detail.suspended
                    ? t('status.suspended')
                    : t('status.active')}
                </Badge>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t">
              <div className="rounded-md border bg-muted/30 p-3 text-center">
                <p className="text-2xl font-bold">{detail.productsCount}</p>
                <p className="text-xs text-muted-foreground">
                  {t('detailDialog.productsCount')}
                </p>
              </div>
              <div className="rounded-md border bg-muted/30 p-3 text-center">
                <p className="text-2xl font-bold">{detail.ordersCount}</p>
                <p className="text-xs text-muted-foreground">
                  {t('detailDialog.ordersCount')}
                </p>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
