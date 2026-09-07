'use client';

import { AuthShell } from '@/components/auth-shell';
import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCustomerLoginForm } from './customer-login-form';

export default function CustomerLoginForm() {
  const { form, isLoginPending, t, handleSubmit } = useCustomerLoginForm();

  return (
    <AuthShell
      title={t('title')}
      subtitle={t('subtitle')}
      footer={
        <>
          {t('registerLinkQuestion')}{' '}
          <Link href="/customer/register" className="text-primary text-sm">
            {t('registerLink')}
          </Link>
        </>
      }
    >
          <Form form={form} onSubmit={handleSubmit} className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('email')}</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder={t('placeholders.email')}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('password')}</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder={t('placeholders.password')}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="-mt-3 flex flex-col items-end gap-1">
              <Link
                href="/customer/forgot-password"
                className="text-primary text-sm"
              >
                {t('forgotPasswordLink')}
              </Link>
              <Link
                href="/customer/resend-verify-email"
                className="text-primary text-sm"
              >
                {t('resendVerifyEmailLink')}
              </Link>
            </div>

            <Button
              disabled={isLoginPending}
              type="submit"
              className="h-11 w-full rounded-lg"
            >
              {isLoginPending ? t('enterButtonLoading') : t('enterButton')}
            </Button>
          </Form>
    </AuthShell>
  );
}
