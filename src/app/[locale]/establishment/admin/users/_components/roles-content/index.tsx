'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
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
import { Label } from '@/components/ui/label';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { useRolesContent } from './roles-content';

export default function RolesContent() {
  const {
    form,
    isRoleDialogOpen,
    selectedRole,
    roles,
    functionalities,
    isDeleteDialogOpen,
    roleToDelete,
    isCreating,
    isDeleting,
    isUpdating,
    handleRequestDelete,
    handleConfirmDelete,
    t,
    resetDeleteDialog,
    setIsDeleteDialogOpen,
    handleOpenRoleDialog,
    setIsRoleDialogOpen,
    handleSubmit,
  } = useRolesContent();

  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Roles</h2>
          <p className="text-muted-foreground">
            Gerencie as funções e permissões do sistema
          </p>
        </div>
        <Button onClick={() => handleOpenRoleDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Role
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {roles?.items.map((role) => (
          <Card key={role.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {role.name}
                <div className="flex items-center gap-2">
                  {/* <Button
                    variant="ghost"
                    size="sm"
                    // onClick={() => viewRoleDetails(role)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button> */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleOpenRoleDialog(role)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRequestDelete(role)}
                    // disabled={role.usersCount > 0}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>{role.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Funcionalidades:</span>
                  <Badge variant="secondary">
                    {role.functionalities.length}
                  </Badge>
                </div>
                {/* <div className="flex items-center justify-between text-sm">
                  <span>Usuários:</span>
                  <Badge variant="outline">{role.usersCount}</Badge>
                </div> */}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isRoleDialogOpen} onOpenChange={setIsRoleDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedRole ? 'Editar Role' : 'Nova Role'}
            </DialogTitle>
            {/* <DialogDescription>
              Configure as permissões e funcionalidades da role
            </DialogDescription> */}
          </DialogHeader>

          <Form form={form} onSubmit={handleSubmit} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome da Role</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Vendedor" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Descreva as responsabilidades desta role"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="functionalities"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Funcionalidades Permitidas</FormLabel>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                      <Checkbox
                        id="select-all"
                        checked={
                          field.value.length === functionalities?.items.length
                        }
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange(
                              functionalities?.items.map((f) => f.id),
                            );
                          } else {
                            field.onChange([]);
                          }
                        }}
                      />
                      <Label htmlFor="select-all" className="font-medium">
                        Selecionar Todas as Funcionalidades
                      </Label>
                    </div>

                    <div className="grid grid-cols-1 gap-2 ml-6">
                      {functionalities?.items.map((functionality) => (
                        <div
                          key={functionality.id}
                          className="flex items-center space-x-2 "
                        >
                          <Checkbox
                            id={functionality.id}
                            checked={field.value.includes(functionality.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                field.onChange([
                                  ...field.value,
                                  functionality.id,
                                ]);
                              } else {
                                field.onChange(
                                  field.value.filter(
                                    (id: string) => id !== functionality.id,
                                  ),
                                );
                              }
                            }}
                            className="cursor-pointer"
                          />
                          <Label
                            htmlFor={functionality.id}
                            className="text-sm text-muted-foreground cursor-pointer"
                          >
                            {functionality.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                disabled={isCreating || isUpdating}
                type="button"
                variant="outline"
                onClick={() => setIsRoleDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button disabled={isCreating || isUpdating} type="submit">
                {selectedRole ? 'Atualizar' : 'Criar'} Role
              </Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>
      <Dialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!open) resetDeleteDialog();
          else setIsDeleteDialogOpen(true);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('deleteDialog.title')}</DialogTitle>
            <DialogDescription>
              {t('deleteDialog.description')}
            </DialogDescription>
          </DialogHeader>

          {roleToDelete && (
            <div className="rounded-md border bg-muted/30 px-3 py-2 text-sm">
              <span className="text-muted-foreground">{t('roleName')}:</span>{' '}
              <span className="font-medium">{roleToDelete.name}</span>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={resetDeleteDialog}
              disabled={isDeleting}
            >
              {t('cancel')}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting || !roleToDelete}
            >
              {isDeleting ? t('deleting') : t('deleteDialog.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
