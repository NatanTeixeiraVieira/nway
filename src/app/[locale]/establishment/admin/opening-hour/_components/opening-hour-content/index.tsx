'use client';

import { PageHeading } from '@/components/page-heading';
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

import { Icon } from '@/components/icon';
import { dateToTimeString, useOpeningHour } from './opening-hour-content';

export default function OpeningHourContent() {
  const {
    t,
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
    <div className="flex flex-col gap-8">
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <PageHeading
          size="lg"
          title={t('page.title')}
          action={
            <DialogTrigger asChild>
              <Button onClick={() => setEditingOpeningHour(null)}>
                <Icon name="Plus" className="size-4" />
                {t('addButton')}
              </Button>
            </DialogTrigger>
          }
        />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingOpeningHour
                  ? t('dialog.editTitle')
                  : t('dialog.addTitle')}
              </DialogTitle>
              <DialogDescription>{t('dialog.description')}</DialogDescription>
            </DialogHeader>
            <Form form={form} onSubmit={handleSubmit} className="space-y-4">
              <FormField
                control={form.control}
                name="weekdayId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('weekdayLabel')}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('weekdayPlaceholder')} />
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
                    <FormLabel required>{t('startTime')}</FormLabel>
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
                    <FormLabel required>{t('endTime')}</FormLabel>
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
                  {t('cancel')}
                </Button>
                <Button type="submit" disabled={isSaving}>
                  {editingOpeningHour ? t('save') : t('create')}
                </Button>
              </DialogFooter>
            </Form>
          </DialogContent>
      </Dialog>

      <div className="grid gap-6">
        {isLoading && (
          <p className="text-muted-foreground text-sm">{t('loading')}</p>
        )}

        {!isLoading &&
          groupedOpeningHours?.items.map((group) => (
            <Card key={group.weekdayName}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon name="Clock" className="h-5 w-5" />
                  {group.weekdayName}
                </CardTitle>
                <CardDescription>
                  {group.openingHours.length === 0
                    ? t('noneRegistered')
                    : `${group.openingHours.length} ${t('countRegisteredSuffix')}`}
                </CardDescription>
              </CardHeader>
              {group.openingHours.length > 0 && (
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t('startTime')}</TableHead>
                        <TableHead>{t('endTime')}</TableHead>
                        <TableHead className="text-right">
                          {t('table.actions')}
                        </TableHead>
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
                                <Icon name="Pencil" className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openDeleteDialog(openingHour.id)}
                              >
                                <Icon name="Trash2" className="h-4 w-4" />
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
            <AlertDialogTitle>{t('deleteDialog.title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('deleteDialog.description')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              {t('deleteDialog.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
