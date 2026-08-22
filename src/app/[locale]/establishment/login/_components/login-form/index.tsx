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
import { useEstablishmentLoginForm } from './login-form';

export default function EstablishmentLoginForm() {
  const { form, isLoginPending, t, handleSubmit } = useEstablishmentLoginForm();

  return (
    <AuthShell
      title={t('title')}
      subtitle={t('subtitle')}
      footer={
        <div className="flex flex-col gap-1.5">
          <p>
            {t('registerLinkQuestion')}{' '}
            <Link
              href="/establishment/register/address"
              className="text-primary text-sm"
            >
              {t('registerLink')}
            </Link>
          </p>
          <p>
            {t('customerLoginLinkQuestion')}{' '}
            <Link href="/customer/login" className="text-primary text-sm">
              {t('customerLoginLink')}
            </Link>
          </p>
        </div>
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

            <Link
              href="/establishment/forgot-password"
              className="text-primary -mt-3 block text-right text-sm"
            >
              {t('forgotPasswordLink')}
            </Link>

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
