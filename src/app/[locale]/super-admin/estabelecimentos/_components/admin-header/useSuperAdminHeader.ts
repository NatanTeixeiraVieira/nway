import { superAdminRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { superAdminLogoutService } from './logout.service';

export const useSuperAdminHeader = () => {
  const router = useRouter();

  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: superAdminLogoutService.logout,
    onSettled: () => {
      router.push(superAdminRedirectWhenNotAuthenticated);
    },
  });

  return { logout, isLoggingOut };
};
