import { toast } from '@/components/ui/sonner';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { PersonalizationProps } from '.';
import { TranslationAdminPersonalizationConstants } from '../../_constants/translation';
import { PersonalizationQueryKeys } from '../../_constants/query-keys';
import { personalizationService } from '../../_services/personalization.service';
import { PersonalizationFormData } from '../../_types/personalization-form-data';
import { usePersonalizationSchema } from '../../_validation/personalization-schema';

type Props = Pick<PersonalizationProps, 'fonts'>;

export const usePersonalizationContent = ({ fonts }: Props) => {
  const t = useGetTranslations(TranslationAdminPersonalizationConstants.path);
  const { personalizationSchema } = usePersonalizationSchema();

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: updateError,
  } = useMutation({
    mutationFn: personalizationService.configurePersonalization,
    onSuccess: () => {
      toast.success(t('toasts.saveSuccessTitle'), {
        description: t('toasts.saveSuccessDescription'),
      });
    },
  });
  useErrorHandling({ error: updateError });

  const {
    data: personalizationSettings,
    isLoading: isLoadingPersonalizationSettings,
    error: personalizationSettingsError,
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

  useEffect(() => {
    if (!personalizationSettings) return;

    form.reset({
      name: personalizationSettings.name,
      primaryColor: personalizationSettings.theme.primaryColor,
      secondaryColor: personalizationSettings.theme.secondaryColor,
      accentColor: personalizationSettings.theme.accentColor,
      backgroundColor: personalizationSettings.theme.backgroundColor,
      surfaceColor: personalizationSettings.theme.surfaceColor,
      textPrimaryColor: personalizationSettings.theme.textPrimaryColor,
      textSecondaryColor: personalizationSettings.theme.textSecondaryColor,
      font: personalizationSettings.theme.font.id,
      description: personalizationSettings.description ?? '',
      baseFontSize: personalizationSettings.theme.baseFontSize.toString(),
      showRelatedProducts: personalizationSettings.showRelatedProducts ?? false,
    });
    setLogoPreview(personalizationSettings.logoImagePath ?? '');
    setFaviconPreview(personalizationSettings.faviconImagePath ?? '');
  }, [personalizationSettings]);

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

  const fontFamily = useWatch({ control: form.control, name: 'font' });
  const baseFontSize = useWatch({
    control: form.control,
    name: 'baseFontSize',
  });

  const handleLogoChange = (file: File | null) => {
    form.setValue('logo', file);
    setLogoPreview((previous) => {
      if (previous.startsWith('blob:')) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : '';
    });
  };

  const handleFaviconChange = (file: File | null) => {
    form.setValue('favicon', file);
    setFaviconPreview((previous) => {
      if (previous.startsWith('blob:')) URL.revokeObjectURL(previous);
      return file ? URL.createObjectURL(file) : '';
    });
  };

  const handleSubmit = form.handleSubmit(
    ({ logo, favicon, baseFontSize, font, ...dto }) => {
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
    fontFamily,
    baseFontSize,
    form,
    isCreating,
    logoPreview,
    faviconPreview,
    handleLogoChange,
    handleFaviconChange,
    handleSubmit,
  };
};
