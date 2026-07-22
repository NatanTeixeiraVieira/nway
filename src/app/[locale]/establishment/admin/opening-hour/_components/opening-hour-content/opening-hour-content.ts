import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';
import { openingHourService } from '../../_services/opening-hour.service';
import { OpeningHour, Weekday } from '../../_types/opening-hour';

const openingHourFormSchema = z.object({
  weekdayId: z.string().min(1, 'Select a weekday'),
  startTime: z.string().min(1, 'Enter the start time'),
  endTime: z.string().min(1, 'Enter the end time'),
});

type OpeningHourFormValues = z.infer<typeof openingHourFormSchema>;

const OPENING_HOURS_QUERY_KEY = ['opening-hours'] as const;
const WEEKDAYS_QUERY_KEY = ['weekdays'] as const;

export function timeStringToDate(time: string): Date {
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

export function dateToTimeString(value: string | Date): string {
  return value.toString();
  // const date = typeof value === 'string' ? new Date(value) : value;
  // return date.toTimeString().slice(0, 5);
}

export const useOpeningHour = () => {
  const queryClient = useQueryClient();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOpeningHour, setEditingOpeningHour] =
    useState<OpeningHour | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [openingHourIdToDelete, setOpeningHourIdToDelete] = useState<
    string | null
  >(null);

  const form = useForm<OpeningHourFormValues>({
    resolver: zodResolver(openingHourFormSchema),
    defaultValues: {
      weekdayId: '',
      startTime: '',
      endTime: '',
    },
  });

  const { data: weekdaysResponse, isLoading: isLoadingWeekdays } = useQuery({
    queryKey: WEEKDAYS_QUERY_KEY,
    queryFn: () => openingHourService.findAllWeekdays(),
  });

  const weekdays: Weekday[] = weekdaysResponse?.data?.items ?? [];

  const { data: openingHours, isLoading: isLoadingOpeningHours } = useQuery({
    queryKey: OPENING_HOURS_QUERY_KEY,
    queryFn: async () => (await openingHourService.findAllPaginated()).data,
    // Weekdays are needed to group/label opening hours, so wait for them first
    enabled: weekdays.length > 0,
  });

  const isLoading = isLoadingWeekdays || isLoadingOpeningHours;

  const createMutation = useMutation({
    mutationFn: openingHourService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OPENING_HOURS_QUERY_KEY });
      toast.success('Opening hour created successfully!');
      handleCloseDialog();
    },
    onError: () => {
      toast.error('Failed to create opening hour.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: openingHourService.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OPENING_HOURS_QUERY_KEY });
      toast.success('Opening hour updated successfully!');
      handleCloseDialog();
    },
    onError: () => {
      toast.error('Failed to update opening hour.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: openingHourService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OPENING_HOURS_QUERY_KEY });
      toast.success('Opening hour deleted successfully!');
      setIsDeleteDialogOpen(false);
      setOpeningHourIdToDelete(null);
    },
    onError: () => {
      toast.error('Failed to delete opening hour.');
    },
  });

  const handleEdit = (openingHour: OpeningHour, weekdayId: string) => {
    setEditingOpeningHour(openingHour);
    form.reset({
      weekdayId,
      startTime: dateToTimeString(openingHour.startDate),
      endTime: dateToTimeString(openingHour.endDate),
    });
    setIsDialogOpen(true);
  };

  const handleDelete = () => {
    if (openingHourIdToDelete) {
      deleteMutation.mutate(openingHourIdToDelete);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingOpeningHour(null);
    form.reset({
      weekdayId: '',
      startTime: '',
      endTime: '',
    });
  };

  const openDeleteDialog = (id: string) => {
    setOpeningHourIdToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  // const groupedOpeningHours = weekdays.map((weekday) => {
  //   return {
  //     weekdayId: weekday.id,
  //     label: weekday.name,
  //     openingHours: openingHours.filter(
  //       (openingHour) => openingHour.weekday.id === weekday.id,
  //     ),
  //   };
  // });
  console.log('🚀 ~ useOpeningHour ~ openingHours:', openingHours);
  console.log('🚀 ~ useOpeningHour ~ weekdays:', weekdays);

  const handleSubmit = form.handleSubmit((values: OpeningHourFormValues) => {
    const payload = {
      weekdayId: values.weekdayId,
      startDate: timeStringToDate(values.startTime),
      endDate: timeStringToDate(values.endTime),
    };

    if (editingOpeningHour) {
      updateMutation.mutate({
        openingHourId: editingOpeningHour.id,
        ...payload,
      });
      return;
    }

    createMutation.mutate(payload);
  });

  return {
    form,
    groupedOpeningHours: openingHours,
    isSaving,
    editingOpeningHour,
    isDialogOpen,
    weekdays,
    isLoading,
    isDeleteDialogOpen,
    deleteMutation,
    handleCloseDialog,
    setIsDeleteDialogOpen,
    handleDelete,
    handleEdit,
    setIsDialogOpen,
    setEditingOpeningHour,
    handleSubmit,
    openDeleteDialog,
  };
};
