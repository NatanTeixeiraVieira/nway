import { CustomerAddress } from '@/app/[locale]/(customer)/[slug]/_types/customer-address';
import { customerAddressService } from '@/app/[locale]/(customer)/[slug]/_services/customer-address.service';
import { QueryKeys } from '@/constants/query-keys';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { cityService } from '@/services/city';
import { postalCodeInfosService } from '@/services/postal-code-infos.service';
import { statesService } from '@/services/states';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FocusEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { SettingsQueryKeys } from '../../_constants/query-keys';
import { TranslationCustomerSettingsConstants } from '../../_constants/translation';
import { CustomerAddressFormData } from '../../_types/customer-address-form-data';
import { useCustomerAddressSchema } from '../../_validations/customer-address-schema';

const EMPTY_FORM: CustomerAddressFormData = {
  name: '',
  postalCode: '',
  street: '',
  streetNumber: '',
  complement: '',
  neighborhood: '',
  state: '',
  city: '',
};

export const useAddressesSection = () => {
  const t = useGetTranslations(TranslationCustomerSettingsConstants.path);
  const { customerAddressSchema } = useCustomerAddressSchema();
  const queryClient = useQueryClient();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(
    null,
  );
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] =
    useState<CustomerAddress | null>(null);

  const form = useForm<CustomerAddressFormData>({
    resolver: zodResolver(customerAddressSchema),
    defaultValues: EMPTY_FORM,
  });

  const state = form.watch('state');

  const [postalCode, setPostalCode] = useState('');

  // ─── Queries ──────────────────────────────────────────────────────────────
  const {
    data: addressesData,
    isLoading: isLoadingAddresses,
    error: addressesError,
  } = useQuery({
    queryKey: SettingsQueryKeys.customerAddresses,
    queryFn: async () => (await customerAddressService.findAll()).data,
  });
  useErrorHandling({ error: addressesError });

  const addresses = addressesData?.items ?? [];

  const { data: statesData } = useQuery({
    queryKey: QueryKeys.states,
    queryFn: () => statesService.findAllStates(),
  });

  const { data: citiesData } = useQuery({
    queryKey: QueryKeys.citiesByState(state),
    queryFn: () => cityService.findCityByState(state),
    enabled: !!state,
  });

  const { data: postalCodeInfosData } = useQuery({
    queryKey: QueryKeys.postalCodeInfos(postalCode),
    queryFn: () => postalCodeInfosService.findByPostalCode(postalCode),
    enabled: postalCode.length === 8,
  });

  useEffect(() => {
    if (!postalCodeInfosData) return;

    const matchedState = statesData?.data.items.find(
      ({ name }) => postalCodeInfosData.state === name,
    );

    if (matchedState) {
      form.setValue('state', matchedState.id);
    }

    form.setValue('neighborhood', postalCodeInfosData.neighborhood);
    form.setValue('street', postalCodeInfosData.street);
  }, [postalCodeInfosData]);

  useEffect(() => {
    if (!postalCodeInfosData || !citiesData?.data.items.length) return;

    const city = citiesData.data.items.find(
      ({ name }) => name === postalCodeInfosData.city,
    );

    if (city) {
      form.setValue('city', city.id);
    }
  }, [citiesData]);

  // ─── Mutations ────────────────────────────────────────────────────────────
  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: (data: CustomerAddressFormData) =>
      customerAddressService.create({
        name: data.name,
        postalCode: data.postalCode,
        street: data.street,
        streetNumber: data.streetNumber || null,
        complement: data.complement || null,
        neighborhood: data.neighborhood || null,
        cityId: data.city,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SettingsQueryKeys.customerAddresses,
      });
      toast.success(t('toasts.addressCreateSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({ error: createError });

  const {
    mutate: mutateUpdate,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: CustomerAddressFormData;
    }) =>
      customerAddressService.update(id, {
        name: data.name,
        postalCode: data.postalCode,
        street: data.street,
        streetNumber: data.streetNumber || null,
        complement: data.complement || null,
        neighborhood: data.neighborhood || null,
        cityId: data.city,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SettingsQueryKeys.customerAddresses,
      });
      toast.success(t('toasts.addressUpdateSuccess'));
      resetDialog();
    },
  });
  useErrorHandling({ error: updateError });

  const {
    mutate: mutateDelete,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => customerAddressService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SettingsQueryKeys.customerAddresses,
      });
      toast.success(t('toasts.addressDeleteSuccess'));
      resetDeleteDialog();
    },
  });
  useErrorHandling({ error: deleteError });

  const {
    mutate: mutateSetDefault,
    isPending: isSettingDefault,
    error: setDefaultError,
  } = useMutation({
    mutationFn: (id: string) => customerAddressService.setDefault(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SettingsQueryKeys.customerAddresses,
      });
      toast.success(t('toasts.addressSetDefaultSuccess'));
    },
  });
  useErrorHandling({ error: setDefaultError });

  // ─── Handlers ─────────────────────────────────────────────────────────────
  const handleSubmit = form.handleSubmit((data) => {
    if (editingAddress) {
      mutateUpdate({ id: editingAddress.id, data });
    } else {
      mutateCreate(data);
    }
  });

  const handleCepBlur = (event: FocusEvent<HTMLInputElement>) => {
    const { value } = event.target;

    if (value.length === 8) {
      setPostalCode(value);
    }
  };

  const handleOpenCreate = () => {
    setEditingAddress(null);
    form.reset(EMPTY_FORM);
    setPostalCode('');
    setIsDialogOpen(true);
  };

  const handleEdit = (address: CustomerAddress) => {
    const matchedState = statesData?.data.items.find(
      ({ uf }) => uf === address.city.stateUf,
    );

    setEditingAddress(address);
    form.reset({
      name: address.name,
      postalCode: address.postalCode,
      street: address.street,
      streetNumber: address.streetNumber ?? '',
      complement: address.complement ?? '',
      neighborhood: address.neighborhood ?? '',
      state: matchedState?.id ?? '',
      city: address.city.id,
    });
    setPostalCode('');
    setIsDialogOpen(true);
  };

  const resetDialog = () => {
    setEditingAddress(null);
    form.reset(EMPTY_FORM);
    setPostalCode('');
    setIsDialogOpen(false);
  };

  const handleRequestDelete = (address: CustomerAddress) => {
    setAddressToDelete(address);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!addressToDelete) return;
    mutateDelete(addressToDelete.id);
  };

  const resetDeleteDialog = () => {
    setAddressToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleSetDefault = (address: CustomerAddress) => {
    mutateSetDefault(address.id);
  };

  return {
    t,
    form,
    handleSubmit,
    isSubmitting: isCreating || isUpdating,

    addresses,
    isLoadingAddresses,

    isDialogOpen,
    setIsDialogOpen,
    editingAddress,
    handleOpenCreate,
    handleEdit,
    resetDialog,
    handleCepBlur,

    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    addressToDelete,
    handleRequestDelete,
    handleConfirmDelete,
    resetDeleteDialog,
    isDeleting,

    statesData,
    citiesData,

    handleSetDefault,
    isSettingDefault,
  };
};
