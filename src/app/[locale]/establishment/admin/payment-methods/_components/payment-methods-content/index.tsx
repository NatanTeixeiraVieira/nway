'use client';

import { Icon } from '@/components/icon';
import { PageHeading } from '@/components/page-heading';
import CustomPaymentMethodsSection from '../custom-payment-methods-section';
import DefaultPaymentMethodsSection from '../default-payment-methods-section';
import { usePaymentMethodsContent } from './payment-methods-content';

export default function PaymentMethodsContent() {
  const {
    t,
    form,
    handleSubmit,
    isDialogOpen,
    setIsDialogOpen,
    editingPaymentMethod,
    isCreating,
    isUpdating,
    isDeleting,
    isLoadingPaymentMethods,
    filteredPaymentMethods,
    searchTerm,
    setSearchTerm,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    itemsPerPage,
    handleOpenCreateDialog,
    handleEdit,
    paymentMethodToDelete,
    setPaymentMethodToDelete,
    handleConfirmDelete,
    resetDialog,
    handleToggleCustomPaymentMethod,
    handleToggleDefaultPaymentMethod,
    isCustomMethodChangingActivation,
    defaultPaymentMethods,
    defaultPaymentMethodsConfig,
  } = usePaymentMethodsContent();

  if (isLoadingPaymentMethods) {
    return (
      <div className="flex items-center justify-center p-8">
        <Icon name="Loader2" className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        title={t('page.title')}
        description={t('page.description')}
      />

      <DefaultPaymentMethodsSection
        methods={defaultPaymentMethodsConfig}
        activeMethods={defaultPaymentMethods}
        onToggle={handleToggleDefaultPaymentMethod}
      />

      <CustomPaymentMethodsSection
        form={form}
        handleSubmit={handleSubmit}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        editingPaymentMethod={editingPaymentMethod}
        isCreating={isCreating}
        isUpdating={isUpdating}
        isDeleting={isDeleting}
        paymentMethods={filteredPaymentMethods}
        searchTerm={searchTerm}
        onSearchTermChange={(value) => {
          setSearchTerm(value);
          setCurrentPage(1);
        }}
        currentPage={currentPage}
        totalPages={totalPages}
        startIndex={startIndex}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        handleOpenCreateDialog={handleOpenCreateDialog}
        handleEdit={handleEdit}
        paymentMethodToDelete={paymentMethodToDelete}
        setPaymentMethodToDelete={setPaymentMethodToDelete}
        handleConfirmDelete={handleConfirmDelete}
        resetDialog={resetDialog}
        onToggleActive={handleToggleCustomPaymentMethod}
        isMethodChangingActivation={isCustomMethodChangingActivation}
      />
    </div>
  );
}
