import { useErrorHandling } from '@/hooks/use-error-handling';
import { useGetTranslations } from '@/i18n/get-translations';
import { queryClient } from '@/lib/query-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { usersQueryKeys } from '../../_constants/query-keys';
import { TranslationAdminUsersConstants } from '../../_constants/translation';
import { rolesService } from '../../_services/roles.service';
import { usersService } from '../../_services/users.service';
import {
  CreateUserRequest,
  FindUser,
  UpdateUserRequest,
} from '../../_types/users';
import { UsersFormData } from '../../_types/users-form-data';
import { useUsersSchema } from '../../_validation/users-schema';

export const useUsersContent = () => {
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<FindUser | null>(null);
  const [userToDelete, setUserToDelete] = useState<FindUser | null>(null);
  const { usersSchema } = useUsersSchema(!!selectedUser);

  const t = useGetTranslations(TranslationAdminUsersConstants.pathUsers);

  const {
    data: users,
    isLoading: isLoadingUsers,
    error: usersError,
  } = useQuery({
    queryKey: usersQueryKeys.findAllUsersPaginated({
      page: 1,
      limit: 10,
    }),
    queryFn: async () => {
      const response = await usersService.findAllPaginated({
        page: 1,
        limit: 10,
      });
      return response.data;
    },
  });

  const form = useForm<UsersFormData>({
    resolver: zodResolver(usersSchema),
    defaultValues: {
      name: '',
      email: '',
      password: undefined,
      roleId: '',
      active: false,
    },
  });

  const userFieldMap = {
    COLLABORATOR_ALREADY_EXISTS: 'email',
    EMAIL_ALREADY_IN_USE: 'email',
  } as const;

  const {
    mutate: mutateCreate,
    isPending: isCreating,
    error: createError,
  } = useMutation({
    mutationFn: (data: CreateUserRequest) => usersService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.findAllUsersPaginated({
          page: 1,
          limit: 10,
        }),
      });
      toast.success(t('toasts.createSuccess'));
      handleResetDialog();
    },
  });
  useErrorHandling({ error: createError, form, fieldMap: userFieldMap });

  const {
    mutate: mutateUpdate,
    isPending: isUpdating,
    error: updateError,
  } = useMutation({
    mutationFn: (data: UpdateUserRequest) => usersService.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.findAllUsersPaginated({
          page: 1,
          limit: 10,
        }),
      });
      toast.success(t('toasts.updateSuccess'));
      handleResetDialog();
    },
  });
  useErrorHandling({ error: updateError, form, fieldMap: userFieldMap });

  const {
    mutate: mutateDelete,
    isPending: isDeleting,
    error: deleteError,
  } = useMutation({
    mutationFn: (id: string) => usersService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: usersQueryKeys.findAllUsersPaginated({
          page: 1,
          limit: 10,
        }),
      });
      toast.success(t('toasts.deleteSuccess'));
      resetDeleteDialog();
    },
  });
  useErrorHandling({ error: deleteError });

  const { data: roles } = useQuery({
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

  const handleOpenUserDialog = (user?: FindUser) => {
    if (user) {
      setSelectedUser(user);
      form.reset(
        {
          name: user.name,
          email: user.email,
          roleId: user.role.id,
          active: user.active,
          password: '',
        },
        { keepDefaultValues: true },
      );
    } else {
      setSelectedUser(null);
      form.reset();
    }

    setIsUserDialogOpen(true);
  };

  const handleResetDialog = () => {
    form.reset();
    setIsUserDialogOpen(false);
  };

  const handleRequestDelete = (user: FindUser) => {
    setUserToDelete(user);
    setIsDeleteDialogOpen(true);
  };

  const resetDeleteDialog = () => {
    setUserToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!userToDelete) return;
    mutateDelete(userToDelete.id);
  };

  const handleSubmit = form.handleSubmit((data) => {
    if (selectedUser) {
      mutateUpdate({ id: selectedUser.id, ...data });
      return;
    }

    mutateCreate(data as CreateUserRequest);
  });

  return {
    form,
    isUserDialogOpen,
    selectedUser,
    roles,
    users,
    isDeleteDialogOpen,
    userToDelete,
    isDeleting,
    isUpdating,
    isCreating,
    handleRequestDelete,
    handleConfirmDelete,
    setIsDeleteDialogOpen,
    t,
    resetDeleteDialog,
    handleOpenUserDialog,
    handleSubmit,
    setIsUserDialogOpen,
  };
};
