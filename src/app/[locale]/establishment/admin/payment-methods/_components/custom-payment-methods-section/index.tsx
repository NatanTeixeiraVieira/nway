import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { CreditCard, Loader2, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { PaymentMethod, PaymentMethodFormData } from '../../_types/payment-methods';

type CustomPaymentMethodsSectionProps = {
  form: UseFormReturn<PaymentMethodFormData>;
  handleSubmit: (event?: React.BaseSyntheticEvent) => Promise<void>;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
  editingPaymentMethod: PaymentMethod | null;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  paymentMethods: PaymentMethod[];
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  currentPage: number;
  totalPages: number;
  startIndex: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  handleOpenCreateDialog: () => void;
  handleEdit: (paymentMethod: PaymentMethod) => void;
  deletePaymentMethod: (id: string) => void;
  resetDialog: () => void;
  onToggleActive: (paymentMethod: PaymentMethod, active: boolean) => void;
  isMethodChangingActivation: (id: string) => boolean;
};

export default function CustomPaymentMethodsSection({
  form,
  handleSubmit,
  isDialogOpen,
  setIsDialogOpen,
  editingPaymentMethod,
  isCreating,
  isUpdating,
  isDeleting,
  paymentMethods,
  searchTerm,
  onSearchTermChange,
  currentPage,
  totalPages,
  startIndex,
  itemsPerPage,
  onPageChange,
  handleOpenCreateDialog,
  handleEdit,
  deletePaymentMethod,
  resetDialog,
  onToggleActive,
  isMethodChangingActivation,
}: CustomPaymentMethodsSectionProps) {
  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Métodos de Pagamento Customizados
                </CardTitle>
                <CardDescription>
                  Adicione métodos de pagamento específicos do seu estabelecimento
                </CardDescription>
              </div>
              <Button onClick={handleOpenCreateDialog} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Adicionar
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar métodos customizados"
                value={searchTerm}
                onChange={(event) => onSearchTermChange(event.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {paymentMethods.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CreditCard className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Nenhum método de pagamento customizado cadastrado</p>
              <p className="text-sm mt-1">
                Clique em &quot;Adicionar&quot; para criar um novo método
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {isMethodChangingActivation(method.id) ? (
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    ) : (
                      <Switch
                        checked={method.active}
                        onCheckedChange={(checked) =>
                          onToggleActive(method, checked)
                        }
                        disabled={isMethodChangingActivation(method.id)}
                      />
                    )}
                    <div>
                      <h4 className="font-medium">{method.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {method.active ? 'Ativo' : 'Inativo'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(method)}
                      disabled={isDeleting}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deletePaymentMethod(method.id)}
                      disabled={isDeleting}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-sm text-muted-foreground">
              <span>
                Exibindo {startIndex + 1} a{' '}
                {Math.min(startIndex + itemsPerPage, paymentMethods.length)} de{' '}
                {paymentMethods.length}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onPageChange(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  Próximo
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingPaymentMethod
                ? 'Editar Método de Pagamento'
                : 'Adicionar Método de Pagamento'}
            </DialogTitle>
            <DialogDescription>
              {editingPaymentMethod
                ? 'Atualize o nome do método de pagamento customizado'
                : 'Crie um novo método de pagamento específico para seu estabelecimento'}
            </DialogDescription>
          </DialogHeader>
          <Form form={form} onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome do Método de Pagamento</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Vale Alimentação, Cheque, etc."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetDialog}
                  disabled={isCreating || isUpdating}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={isCreating || isUpdating}>
                  {isCreating || isUpdating
                    ? 'Salvando...'
                    : editingPaymentMethod
                      ? 'Atualizar'
                      : 'Adicionar'}
                </Button>
              </DialogFooter>
            </div>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
