'use client';

import { Loader2 } from 'lucide-react';
import CustomPaymentMethodsSection from '../custom-payment-methods-section';
import DefaultPaymentMethodsSection from '../default-payment-methods-section';
import { usePaymentMethodsContent } from './payment-methods-content';

export default function PaymentMethodsContent() {
  const {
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
    deletePaymentMethod,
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
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Pagamentos</h1>
        <p className="text-muted-foreground">
          Cadastre e selecione os métodos de pagamento aceitos pelo seu
          estabelecimento
        </p>
      </div>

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
        deletePaymentMethod={deletePaymentMethod}
        resetDialog={resetDialog}
        onToggleActive={handleToggleCustomPaymentMethod}
        isMethodChangingActivation={isCustomMethodChangingActivation}
      />
    </div>
  );
}
