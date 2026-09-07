'use client';

import { Icon } from '@/components/icon';
import { buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { customerRedirectWhenNotAuthenticated } from '@/constants/redirects';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';
import { customerLogoutService } from './logout.service';

export default function HeaderAccountMenu() {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);
  const router = useRouter();

  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: customerLogoutService.logout,
    onSettled: () => {
      // Hard navigation, not router.push: this header (and others gated on
      // server-read cookies) can otherwise be served stale from Next's
      // client-side Router Cache/back-forward cache on a later visit to an
      // already-cached route (Link, back/forward) after logout clears the
      // cookies. Mirrors the hard redirect api.ts already does on a 401.
      window.location.href = customerRedirectWhenNotAuthenticated;
    },
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('icons.account')}
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}
      >
        <Icon name="User" className="text-muted-foreground size-[17px]" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => router.push('/customer/settings')}>
          <Icon name="User" className="mr-2 h-4 w-4" />
          <span>{t('accountMenu.myAccount')}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          disabled={isLoggingOut}
          onClick={() => logout()}
        >
          <Icon name="LogOut" className="mr-2 h-4 w-4" />
          <span>{t('accountMenu.logout')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
