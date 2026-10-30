import { toast } from '@/components/ui/sonner';
import { EDIT_LOCK_HEARTBEAT_INTERVAL_MS } from '@/constants/edit-lock';
import { AppError } from '@/errors/app-error';
import { useEditLock } from '@/hooks/use-edit-lock';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { usersQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminUsersConstants } from '../../_constants/translation';
import { functionalitiesService } from '../../_services/functionalities.service';
import { rolesService } from '../../_services/roles.service';
import {
  CreateRoleRequest,
  FindRole,
  UpdateRoleRequest,
} from '../../_types/roles';
import { RolesFormData } from '../../_types/roles-form-data';
import { useRolesSchema } from '../../_validation/role-schema';

export const useRolesContent = () => {
  const [selectedRole, setSelectedRole] = useState<FindRole | null>(null);
  const [roleToDelete, setRoleToDelete] = useState<FindRole | null>(null);
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const { rolesSchema } = useRolesSchema();
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminUsersConstants.pathRoles);
  const tEditLock = useGetTranslations('common.editLock');

  const {
    data: roles,
    isLoading: isLoadingRoles,
    error: rolesError,
    refetch: refetchRoles,
  } = useQuery({
    queryKey: usersQueryKeys.findAllRolesPaginated({
      page: 1,
      limit: 10,
    }),
    queryFn: async () => {
      const response = await rolesService.findAllPaginated({
        page: 1,
        limit: 10,
      });
      return response.data;
    },
    // Keeps the "Em edição por" badges in step with the edit-lock heartbeat.
    refetchInterval: EDIT_LOCK_HEARTBEAT_INTERVAL_MS,
  });

  useErrorHandling({ error: rolesError });

  const {
    data: functionalities,
    isLoading: isLoadingFunctionalities,
    error: functionalitiesError,
  } = useQuery({
    queryKey: usersQueryKeys.findAllFunctionalities(),
    queryFn: async () => {
      const response = await functionalitiesService.findAll();
      return response.data;
    },
  });

  useErrorHandling({ error: functionalitiesError });

  const form = useForm<RolesFormData>({
    resolver: zodResolver(rolesSchema),
    defaultValues: {
      name: '',
      description: '',
      functionalities: [],
    },
  });

  const applyRoleToForm = (role: FindRole) => {
    form.reset(
      {
        name: role.name,
        description: role.description,
        functionalities: role.functionalities.map(({ id }) => id),
      },
      { keepDefaultValues: true },
    );
  };

  // The dialog is filled from the listing, so reloading means refetching it
  // and re-applying this role.
  const reloadSelectedRole = async () => {
    if (!selectedRole) return;

    const { data } = await refetchRoles();
    const fresh = data?.items.find(({ id }) => id === selectedRole.id);

    if (fresh) {
      setSelectedRole(fresh);
      applyRoleToForm(fresh);
    }
  };

  const editLock = useEditLock({
    resource:
      isRoleDialogOpen && selectedRole
        ? { type: 'role', id: selectedRole.id }
        : null,
    onTakenOver: (previousHolder) => {
      reloadSelectedRole();
      toast.success(
        previousHolder
          ? tEditLock('toasts.released').replace('{name}', previousHolder.name)
          : tEditLock('toasts.releasedGeneric'),
      );
    },
    onResumed: (changed) => {
      if (!changed) return;
      reloadSelectedRole();
      toast.info(tEditLock('toasts.reloaded'));
    },
  });

  const isReadOnly = !!selectedRole && editLock.isReadOnly;

  const roleFieldMap = {
    ROLE_ALREADY_EXISTS: 'name',
    ROLE_NAME_RESERVED: 'name',
  } as const;

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: (data: CreateRoleRequest) => rolesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.findAllRolesPaginated({
          page: 1,
          limit: 10,
        }),
      });
      toast.success(t('toasts.createSuccess'));
      handleResetDialog();
    },
  });
  useErrorHandling({ error: createError, form, fieldMap: roleFieldMap });

  const {
    mutate: mutateUpdate,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: (data: UpdateRoleRequest) =>
      rolesService.update(data, editLock.sessionHeaders),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.findAllRolesPaginated({
          page: 1,
          limit: 10,
        }),
      });
      toast.success(t('toasts.updateSuccess'));
      handleResetDialog();
    },
  });
  useErrorHandling({ error: updateError, form, fieldMap: roleFieldMap });

  useEffect(() => {
    if (
      updateError instanceof AppError &&
      updateError.codes.includes('EDIT_LOCK_NOT_HELD')
    ) {
      editLock.verify();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateError]);

  const {
    mutate: mutateDelete,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => rolesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.findAllRolesPaginated({
          page: 1,
          limit: 10,
        }),
      });
      toast.success(t('toasts.deleteSuccess'));
      resetDeleteDialog();
    },
  });
  useErrorHandling({ error: deleteError });

  const handleOpenRoleDialog = (role?: FindRole) => {
    if (role) {
      setSelectedRole(role);
      applyRoleToForm(role);
    } else {
      setSelectedRole(null);
      form.reset();
    }
    setIsRoleDialogOpen(true);
  };

  const handleResetDialog = () => {
    form.reset();
    setIsRoleDialogOpen(false);
  };

  const handleSubmit = form.handleSubmit((data) => {
    if (isReadOnly) return;

    if (selectedRole) {
      mutateUpdate({ id: selectedRole.id, ...data });
      return;
    }

    mutateCreate(data);
  });

  const resetDeleteDialog = () => {
    setRoleToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!roleToDelete) return;
    mutateDelete(roleToDelete.id);
  };

  const handleRequestDelete = (role: FindRole) => {
    setRoleToDelete(role);
    setIsDeleteDialogOpen(true);
  };

  return {
    selectedRole,
    editLock,
    isReadOnly,
    isRoleDialogOpen,
    form,
    roles,
    functionalities,
    isDeleteDialogOpen,
    roleToDelete,
    isCreating,
    isUpdating,
    isDeleting,
    handleRequestDelete,
    handleConfirmDelete,
    resetDeleteDialog,
    t,
    setIsDeleteDialogOpen,
    handleSubmit,
    setIsRoleDialogOpen,
    handleOpenRoleDialog,
  };
};
