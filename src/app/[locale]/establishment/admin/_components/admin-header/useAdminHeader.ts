import { establishmentRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { establishmentLogoutService } from './logout.service';

export const useAdminHeader = () => {
  const router = useRouter();

  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: establishmentLogoutService.logout,
    onSettled: () => {
      router.push(establishmentRedirectWhenNotAuthenticated);
    },
  });

  return { logout, isLoggingOut };
};
