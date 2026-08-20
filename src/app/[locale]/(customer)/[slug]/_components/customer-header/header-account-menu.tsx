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
      router.push(customerRedirectWhenNotAuthenticated);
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
