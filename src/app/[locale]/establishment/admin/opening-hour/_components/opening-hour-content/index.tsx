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
  DialogTrigger,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { Clock, Pencil, Plus, Trash2 } from 'lucide-react';
import { dateToTimeString, useOpeningHour } from './opening-hour-content';

export default function OpeningHourContent() {
  const {
    form,
    groupedOpeningHours,
    isSaving,
    isLoading,
    editingOpeningHour,
    isDialogOpen,
    deleteMutation,
    isDeleteDialogOpen,
    weekdays,
    handleDelete,
    openDeleteDialog,
    handleEdit,
    setIsDeleteDialogOpen,
    handleCloseDialog,
    setIsDialogOpen,
    handleSubmit,
    setEditingOpeningHour,
  } = useOpeningHour();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Horários de Funcionamento
          </h1>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingOpeningHour(null)}>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Horário
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingOpeningHour ? 'Editar Horário' : 'Adicionar Horário'}
              </DialogTitle>
              <DialogDescription>
                Informe o dia da semana e o intervalo de horário.
              </DialogDescription>
            </DialogHeader>
            <Form form={form} onSubmit={handleSubmit} className="space-y-4">
              <FormField
                control={form.control}
                name="weekdayId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dia da Semana</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o dia da semana" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {weekdays.map((weekday) => (
                          <SelectItem key={weekday.id} value={weekday.id}>
                            {weekday.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Horário Inicial</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Horário Final</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseDialog}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSaving}>
                  {editingOpeningHour ? 'Salvar Alterações' : 'Cadastrar'}
                </Button>
              </DialogFooter>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6">
        {isLoading && (
          <p className="text-muted-foreground text-sm">
            Carregando horários...
          </p>
        )}

        {!isLoading &&
          groupedOpeningHours?.items.map((group) => (
            <Card key={group.weekdayName}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  {group.weekdayName}
                </CardTitle>
                <CardDescription>
                  {group.openingHours.length === 0
                    ? 'Nenhum horário cadastrado.'
                    : `${group.openingHours.length} horário(s) cadastrado(s).`}
                </CardDescription>
              </CardHeader>
              {group.openingHours.length > 0 && (
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Horário Inicial</TableHead>
                        <TableHead>Horário Final</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {group.openingHours.map((openingHour) => (
                        <TableRow key={openingHour.id}>
                          <TableCell className="font-medium">
                            {dateToTimeString(openingHour.startDate)}
                          </TableCell>
                          <TableCell>
                            {dateToTimeString(openingHour.endDate)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  handleEdit(openingHour, group.weekdayId)
                                }
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openDeleteDialog(openingHour.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              )}
            </Card>
          ))}
      </div>

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza de que deseja excluir este horário de funcionamento?
              Esta ação não poderá ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
