'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Ban, CircleCheck, Eye, RotateCcw, Search } from 'lucide-react';
import { useEstablishmentsContent } from './establishments-content';
import { DeactivateEstablishmentDialog } from './deactivate-establishment-dialog';
import { EstablishmentDetailDialog } from './establishment-detail-dialog';
import { EstablishmentStatusBadge } from './establishment-status-badge';
import { RemoveDeactivationDialog } from './remove-deactivation-dialog';
import { RemoveSuspensionDialog } from './remove-suspension-dialog';
import { SuspendEstablishmentDialog } from './suspend-establishment-dialog';

const formatDate = (value: string) => new Date(value).toLocaleDateString('pt-BR');

export default function EstablishmentsContent() {
  const {
    t,
    search,
    setSearch,
    establishments,
    isLoadingEstablishments,
    detail,
    detailEstablishment,
    isLoadingDetail,
    handleOpenDetailDialog,
    handleCloseDetailDialog,
    suspendForm,
    suspendEstablishment,
    isSuspendConfirmOpen,
    setIsSuspendConfirmOpen,
    isSuspending,
    handleOpenSuspendDialog,
    handleCloseSuspendDialog,
    handleRequestSuspendConfirm,
    handleConfirmSuspend,
    removeSuspensionForm,
    removeSuspensionEstablishment,
    isRemoveSuspensionConfirmOpen,
    setIsRemoveSuspensionConfirmOpen,
    isRemovingSuspension,
    handleOpenRemoveSuspensionDialog,
    handleCloseRemoveSuspensionDialog,
    handleRequestRemoveSuspensionConfirm,
    handleConfirmRemoveSuspension,
    deactivateForm,
    deactivateEstablishment,
    isDeactivateConfirmOpen,
    setIsDeactivateConfirmOpen,
    isDeactivating,
    handleOpenDeactivateDialog,
    handleCloseDeactivateDialog,
    handleRequestDeactivateConfirm,
    handleConfirmDeactivate,
    removeDeactivationForm,
    removeDeactivationEstablishment,
    isRemoveDeactivationConfirmOpen,
    setIsRemoveDeactivationConfirmOpen,
    isRemovingDeactivation,
    handleOpenRemoveDeactivationDialog,
    handleCloseRemoveDeactivationDialog,
    handleRequestRemoveDeactivationConfirm,
    handleConfirmRemoveDeactivation,
  } = useEstablishmentsContent();

  return (
    <>
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">{t('list.title')}</h2>

        <div className="relative mb-4 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder={t('list.searchPlaceholder')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('table.name')}</TableHead>
              <TableHead>{t('table.email')}</TableHead>
              <TableHead>{t('table.cnpj')}</TableHead>
              <TableHead>{t('table.createdAt')}</TableHead>
              <TableHead>{t('table.status')}</TableHead>
              <TableHead>{t('table.actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!isLoadingEstablishments && establishments?.items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  {t('list.empty')}
                </TableCell>
              </TableRow>
            )}
            {establishments?.items.map((establishment) => (
              <TableRow key={establishment.id}>
                <TableCell className="font-medium">{establishment.name}</TableCell>
                <TableCell>{establishment.email ?? '-'}</TableCell>
                <TableCell>{establishment.cnpj}</TableCell>
                <TableCell>{formatDate(establishment.createdAt)}</TableCell>
                <TableCell>
                  <EstablishmentStatusBadge
                    deactivated={establishment.deactivated}
                    reactivationPending={establishment.reactivationPending}
                    suspended={establishment.suspended}
                    t={t}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      title={t('actions.view')}
                      onClick={() => handleOpenDetailDialog(establishment)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    {!establishment.suspended && !establishment.deactivated && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-yellow-600 hover:bg-yellow-50 hover:text-yellow-700"
                        title={t('actions.suspend')}
                        onClick={() => handleOpenSuspendDialog(establishment)}
                      >
                        <Ban className="h-4 w-4" />
                      </Button>
                    )}

                    {establishment.suspended && !establishment.deactivated && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                        title={t('actions.removeSuspension')}
                        onClick={() =>
                          handleOpenRemoveSuspensionDialog(establishment)
                        }
                      >
                        <CircleCheck className="h-4 w-4" />
                      </Button>
                    )}

                    {!establishment.deactivated && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        title={t('actions.deactivate')}
                        onClick={() => handleOpenDeactivateDialog(establishment)}
                      >
                        <Ban className="h-4 w-4" />
                      </Button>
                    )}

                    {establishment.deactivated && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                        title={t('actions.removeDeactivation')}
                        onClick={() =>
                          handleOpenRemoveDeactivationDialog(establishment)
                        }
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <EstablishmentDetailDialog
        establishment={detailEstablishment}
        detail={detail}
        isLoading={isLoadingDetail}
        onOpenChange={(open) => !open && handleCloseDetailDialog()}
        t={t}
      />

      <SuspendEstablishmentDialog
        establishment={suspendEstablishment}
        form={suspendForm}
        isConfirmOpen={isSuspendConfirmOpen}
        setIsConfirmOpen={setIsSuspendConfirmOpen}
        isSuspending={isSuspending}
        onClose={handleCloseSuspendDialog}
        onRequestConfirm={handleRequestSuspendConfirm}
        onConfirm={handleConfirmSuspend}
        t={t}
      />

      <RemoveSuspensionDialog
        establishment={removeSuspensionEstablishment}
        form={removeSuspensionForm}
        isConfirmOpen={isRemoveSuspensionConfirmOpen}
        setIsConfirmOpen={setIsRemoveSuspensionConfirmOpen}
        isRemoving={isRemovingSuspension}
        onClose={handleCloseRemoveSuspensionDialog}
        onRequestConfirm={handleRequestRemoveSuspensionConfirm}
        onConfirm={handleConfirmRemoveSuspension}
        t={t}
      />

      <DeactivateEstablishmentDialog
        establishment={deactivateEstablishment}
        form={deactivateForm}
        isConfirmOpen={isDeactivateConfirmOpen}
        setIsConfirmOpen={setIsDeactivateConfirmOpen}
        isDeactivating={isDeactivating}
        onClose={handleCloseDeactivateDialog}
        onRequestConfirm={handleRequestDeactivateConfirm}
        onConfirm={handleConfirmDeactivate}
        t={t}
      />

      <RemoveDeactivationDialog
        establishment={removeDeactivationEstablishment}
        form={removeDeactivationForm}
        isConfirmOpen={isRemoveDeactivationConfirmOpen}
        setIsConfirmOpen={setIsRemoveDeactivationConfirmOpen}
        isRemoving={isRemovingDeactivation}
        onClose={handleCloseRemoveDeactivationDialog}
        onRequestConfirm={handleRequestRemoveDeactivationConfirm}
        onConfirm={handleConfirmRemoveDeactivation}
        t={t}
      />
    </>
  );
}
