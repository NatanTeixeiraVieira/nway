import { toast } from '@/components/ui/sonner';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { PersonalizationProps } from '.';
import { personalizationService } from '../../_services/personalization.service';
import { PersonalizationFormData } from '../../_types/personalization-form-data';
import { usePersonalizationSchema } from '../../_validation/personalization-schema';

type Props = Pick<PersonalizationProps, 'fonts'>;

export const usePersonalizationContent = ({ fonts }: Props) => {
  const { personalizationSchema } = usePersonalizationSchema();

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: updateError,
  } = useMutation({
    mutationFn: personalizationService.configurePersonalization,
    onSuccess: () => {
      toast.success('Configurações salvas', {
        description:
          'As configurações de personalização foram atualizadas com sucesso.',
      });
    },
  });
  useErrorHandling({ error: updateError });

  const form = useForm<PersonalizationFormData>({
    resolver: zodResolver(personalizationSchema),
    defaultValues: {
      name: 'Minha Loja',
      primaryColor: '#0066cc',
      secondaryColor: '#6c757d',
      accentColor: '#ff6b6b',
      backgroundColor: '#ffffff',
      surfaceColor: '#f8f9fa',
      textPrimaryColor: '#212529',
      textSecondaryColor: '#6c757d',
      font: fonts.items[0].id,
      description: '',
      baseFontSize: '16',
      showRelatedProducts: true,
      logo: null,
      favicon: null,
    },
  });

  const fontFamily = useWatch({ control: form.control, name: 'font' });
  const baseFontSize = useWatch({
    control: form.control,
    name: 'baseFontSize',
  });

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
    fontFamily,
    baseFontSize,
    form,
    isCreating,
    handleSubmit,
  };
};
