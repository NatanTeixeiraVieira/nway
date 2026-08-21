import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';
import { TranslationAdminOpeningHourConstants } from '../../_constants/translation';
import { openingHourService } from '../../_services/opening-hour.service';
import { OpeningHour, Weekday } from '../../_types/opening-hour';
import {
  openingHourSchemaInfer,
  useOpeningHourSchema,
} from '../../_validations/opening-hour-schema';

type OpeningHourFormValues = z.infer<typeof openingHourSchemaInfer>;

const OPENING_HOURS_QUERY_KEY = ['opening-hours'] as const;
const WEEKDAYS_QUERY_KEY = ['weekdays'] as const;

// An opening time is a wall-clock value for the establishment, not an
// instant, so it travels as a plain "HH:mm" string in both directions. It
// used to be turned into a Date on the way out, which the browser serialised
// as UTC and the API shifted back using the *server's* timezone - correct
// only while both happened to share one.
export function dateToTimeString(value: string | Date): string {
  return value.toString().slice(0, 5);
}

export const useOpeningHour = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminOpeningHourConstants.path);
  const { openingHourSchema } = useOpeningHourSchema();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOpeningHour, setEditingOpeningHour] =
    useState<OpeningHour | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [openingHourIdToDelete, setOpeningHourIdToDelete] = useState<
    string | null
  >(null);

  const form = useForm<OpeningHourFormValues>({
    resolver: zodResolver(openingHourSchema),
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
      toast.success(t('toasts.createSuccess'));
      handleCloseDialog();
    },
    onError: () => {
      toast.error(t('toasts.createError'));
    },
  });

  const updateMutation = useMutation({
    mutationFn: openingHourService.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OPENING_HOURS_QUERY_KEY });
      toast.success(t('toasts.updateSuccess'));
      handleCloseDialog();
    },
    onError: () => {
      toast.error(t('toasts.updateError'));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: openingHourService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OPENING_HOURS_QUERY_KEY });
      toast.success(t('toasts.deleteSuccess'));
      setIsDeleteDialogOpen(false);
      setOpeningHourIdToDelete(null);
    },
    onError: () => {
      toast.error(t('toasts.deleteError'));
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
  const handleSubmit = form.handleSubmit((values: OpeningHourFormValues) => {
    const payload = {
      weekdayId: values.weekdayId,
      startDate: values.startTime,
      endDate: values.endTime,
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
    t,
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
