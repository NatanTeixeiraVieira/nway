import { establishmentRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useErrorHandling } from '@/hooks/use-error-handling';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { AdminSidebarQueryKeys } from './_constants/query-keys';
import { adminUserService } from './admin-user.service';
import { establishmentLogoutService } from './logout.service';

export const useAdminUser = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: AdminSidebarQueryKeys.adminUser,
    queryFn: async () => (await adminUserService.findMe()).data,
  });

  useErrorHandling({ error });

  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: establishmentLogoutService.logout,
    onSettled: () => {
      queryClient.removeQueries({ queryKey: AdminSidebarQueryKeys.adminUser });
      router.push(establishmentRedirectWhenNotAuthenticated);
    },
  });

  return { user, isLoading, logout, isLoggingOut };
};
