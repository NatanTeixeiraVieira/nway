import { toast } from '@/components/ui/sonner';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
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

  const {
    data: roles,
    isLoading: isLoadingRoles,
    error: rolesError,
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
    mutationFn: (data: UpdateRoleRequest) => rolesService.update(data),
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
      form.reset(
        {
          name: role.name,
          description: role.description,
          functionalities: role.functionalities.map(({ id }) => id),
        },
        { keepDefaultValues: true },
      );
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
