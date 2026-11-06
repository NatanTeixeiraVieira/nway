import { toast } from '@/components/ui/sonner';
import { AppError } from '@/errors/app-error';
import { useEditLock } from '@/hooks/use-edit-lock';
import { useUnsavedChangesGuard } from '@/hooks/use-unsaved-changes-guard';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AdminSidebarQueryKeys } from '../../../_components/admin-sidebar/_constants/query-keys';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { PersonalizationProps } from '.';
import { TranslationAdminPersonalizationConstants } from '../../_constants/translation';
import { PersonalizationQueryKeys } from '../../_constants/query-keys';
import { personalizationService } from '../../_services/personalization.service';
import {
  ConfigurePersonalizationRequest,
  FindPersonalizationSettingsResponse,
} from '../../_types/personalization';
import { PersonalizationFormData } from '../../_types/personalization-form-data';
import { usePersonalizationSchema } from '../../_validation/personalization-schema';

type Props = Pick<PersonalizationProps, 'fonts'>;

export const usePersonalizationContent = ({ fonts }: Props) => {
  const t = useGetTranslations(TranslationAdminPersonalizationConstants.path);
  const queryClient = useQueryClient();
  const tEditLock = useGetTranslations('common.editLock');
  const { personalizationSchema } = usePersonalizationSchema();

  // Opening this screen isn't editing yet: the lock is only taken on the
  // first change, and until then it just watches whether someone else is.
  // Personalization and settings share the establishment's lock.
  const editLock = useEditLock({
    resource: { type: 'establishment-personalization' },
    mode: 'demand',
    onTakenOver: (previousHolder) => {
      reloadSettings();
      toast.success(
        previousHolder
          ? tEditLock('toasts.released').replace('{name}', previousHolder.name)
          : tEditLock('toasts.releasedGeneric'),
      );
    },
    onResumed: (changed) => {
      if (!changed) return;
      reloadSettings();
      toast.info(tEditLock('toasts.reloaded'));
    },
  });

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: updateError,
  } = useMutation({
    mutationFn: (request: ConfigurePersonalizationRequest) =>
      personalizationService.configurePersonalization(
        request,
        editLock.sessionHeaders,
      ),
    onSuccess: () => {
      toast.success(t('toasts.saveSuccessTitle'), {
        description: t('toasts.saveSuccessDescription'),
      });
      // The form must be clean before releasing, otherwise the dirty-state
      // effect below takes the lock right back. The images were already
      // uploaded, so they're cleared to not be sent again.
      form.reset({ ...form.getValues(), logo: null, favicon: null });
      // Saved means nothing pending here anymore: let others edit.
      editLock.release();
      queryClient.invalidateQueries({
        queryKey: PersonalizationQueryKeys.findPersonalizationSettings(),
      });
      queryClient.invalidateQueries({
        queryKey: AdminSidebarQueryKeys.adminUser,
      });
    },
  });
  useErrorHandling({
    error: updateError,
    onError: (error) => {
      if (
        error instanceof AppError &&
        error.codes.includes('EDIT_LOCK_NOT_HELD')
      ) {
        editLock.verify();
      }
    },
  });

  const {
    data: personalizationSettings,
    isLoading: isLoadingPersonalizationSettings,
    error: personalizationSettingsError,
    refetch: refetchPersonalizationSettings,
  } = useQuery({
    queryKey: PersonalizationQueryKeys.findPersonalizationSettings(),
    queryFn: async () => {
      const response =
        await personalizationService.findPersonalizationSettings();
      return response.data;
    },
  });

  const [logoPreview, setLogoPreview] = useState('');
  const [faviconPreview, setFaviconPreview] = useState('');

  const applySettings = (settings: FindPersonalizationSettingsResponse) => {
    form.reset({
      name: settings.name,
      primaryColor: settings.theme.primaryColor,
      secondaryColor: settings.theme.secondaryColor,
      accentColor: settings.theme.accentColor,
      backgroundColor: settings.theme.backgroundColor,
      surfaceColor: settings.theme.surfaceColor,
      textPrimaryColor: settings.theme.textPrimaryColor,
      textSecondaryColor: settings.theme.textSecondaryColor,
      font: settings.theme.font.id,
      description: settings.description ?? '',
      baseFontSize: settings.theme.baseFontSize.toString(),
      showRelatedProducts: settings.showRelatedProducts ?? false,
    });
    setLogoPreview(settings.logoImagePath ?? '');
    setFaviconPreview(settings.faviconImagePath ?? '');
  };

  useEffect(() => {
    if (personalizationSettings) applySettings(personalizationSettings);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personalizationSettings]);

  const reloadSettings = async () => {
    const { data } = await refetchPersonalizationSettings();
    if (data) applySettings(data);
  };

  const form = useForm<PersonalizationFormData>({
    resolver: zodResolver(personalizationSchema),
    defaultValues: {
      name: 'Minha Loja',
      primaryColor: '',
      secondaryColor: '',
      accentColor: '',
      backgroundColor: '',
      surfaceColor: '',
      textPrimaryColor: '',
      textSecondaryColor: '',
      font: fonts.items[0].id,
      description: '',
      baseFontSize: '',
      showRelatedProducts: false,
      logo: null,
      favicon: null,
    },
  });

  const { isDirty } = form.formState;

  const unsavedChangesGuard = useUnsavedChangesGuard(
    isDirty && !editLock.isReadOnly,
  );

  useEffect(() => {
    if (isDirty && editLock.status === 'idle') editLock.acquire();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDirty, editLock.status]);

  // Someone else got there first: drop the local changes.
  useEffect(() => {
    if (editLock.status === 'locked' && personalizationSettings) {
      applySettings(personalizationSettings);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editLock.status]);

  const fontFamily = useWatch({ control: form.control, name: 'font' });
  const baseFontSize = useWatch({
    control: form.control,
    name: 'baseFontSize',
  });

  const handleLogoChange = (file: File | null) => {
    form.setValue('logo', file, { shouldDirty: true });
    setLogoPreview((previous) => {
      if (previous.startsWith('blob:')) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : '';
    });
  };

  const handleFaviconChange = (file: File | null) => {
    form.setValue('favicon', file, { shouldDirty: true });
    setFaviconPreview((previous) => {
      if (previous.startsWith('blob:')) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : '';
    });
  };

  const handleSubmit = form.handleSubmit(
    async ({ logo, favicon, baseFontSize, font, ...dto }) => {
      if (!(await editLock.acquire())) return;

      mutateCreate({
        dto: {
          ...dto,
          font: {
            id: font,
            size: +baseFontSize,
          },
        },
        faviconImage: favicon,
        logoImage: logo,
      });
    },
  );

  return {
    t,
    editLock,
    fontFamily,
    baseFontSize,
    form,
    isCreating,
    logoPreview,
    faviconPreview,
    handleLogoChange,
    handleFaviconChange,
    handleSubmit,
    unsavedChangesGuard,
  };
};
