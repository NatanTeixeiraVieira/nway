'use client';

import { AuthShell } from '@/components/auth-shell';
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
import { useSuperAdminLoginForm } from './login-form';

export default function SuperAdminLoginForm() {
  const { form, isLoginPending, t, handleSubmit } = useSuperAdminLoginForm();

  return (
    <AuthShell
      title={t('title')}
      subtitle={t('subtitle')}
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
