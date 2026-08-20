'use client';

import {
  DataPanel,
  DataPanelBody,
  DataPanelFilters,
} from '@/components/data-panel';
import { Icon } from '@/components/icon';
import { PageHeading } from '@/components/page-heading';
import { SearchField } from '@/components/search-field';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
      <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        eyebrow={
          establishments ? `${establishments.items.length} · ${t('list.title')}` : undefined
        }
        title={t('list.title')}
      />

      <DataPanel>
        <DataPanelFilters>
          <SearchField
            placeholder={t('list.searchPlaceholder')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </DataPanelFilters>

        <DataPanelBody>
        <Table className="[&_tbody_tr:nth-child(even)]:bg-zebra">
          <TableHeader>
            <TableRow>
              <TableHead className="pl-0">{t('table.name')}</TableHead>
              <TableHead>{t('table.email')}</TableHead>
              <TableHead>{t('table.cnpj')}</TableHead>
              <TableHead>{t('table.createdAt')}</TableHead>
              <TableHead>{t('table.status')}</TableHead>
              <TableHead className="pr-0 text-right">
                {t('table.actions')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!isLoadingEstablishments && establishments?.items.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-muted-foreground py-14 text-center"
                >
                  {t('list.empty')}
                </TableCell>
              </TableRow>
            )}
            {establishments?.items.map((establishment) => (
              <TableRow key={establishment.id}>
                <TableCell className="pl-0 text-[14.5px] font-medium">
                  {establishment.name}
                </TableCell>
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
                <TableCell className="pr-0">
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      title={t('actions.view')}
                      onClick={() => handleOpenDetailDialog(establishment)}
                    >
                      <Icon name="Eye" className="h-4 w-4" />
                    </Button>

                    {!establishment.suspended && !establishment.deactivated && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-yellow-600 hover:bg-yellow-50 hover:text-yellow-700"
                        title={t('actions.suspend')}
                        onClick={() => handleOpenSuspendDialog(establishment)}
                      >
                        <Icon name="Ban" className="h-4 w-4" />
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
                        <Icon name="CircleCheck" className="h-4 w-4" />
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
                        <Icon name="Ban" className="h-4 w-4" />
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
                        <Icon name="RotateCcw" className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </DataPanelBody>
      </DataPanel>
      </div>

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
