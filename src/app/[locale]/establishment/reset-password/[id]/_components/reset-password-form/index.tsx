'use client';

import { AuthShell } from '@/components/auth-shell';
import { Icon } from '@/components/icon';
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
import { useResetPasswordForm } from './reset-password-form';

type Props = {
  collaboratorId: string;
};

export default function ResetPasswordForm({ collaboratorId }: Props) {
  const {
    t,
    form,
    hasToken,
    isResetPasswordPending,
    isResetPasswordSuccess,
    handleSubmit,
  } = useResetPasswordForm(collaboratorId);

  if (!hasToken) {
    return (
      <div className="bg-surface flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-[460px]">
          <div className="bg-card flex flex-col items-center gap-3 rounded-xl border p-8 text-center">
            <div className="bg-destructive-muted mb-1 flex size-12 items-center justify-center rounded-xl">
              <Icon name="XCircle" className="text-destructive-strong size-6" />
            </div>
            <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">
              {t('invalidToken.title')}
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('invalidToken.description')}
            </p>
            <Link
              href="/establishment/forgot-password"
              className="text-primary mt-2 text-sm"
            >
              {t('forgotPasswordLink')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isResetPasswordSuccess) {
    return (
      <div className="bg-surface flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-[460px]">
          <div className="bg-card flex flex-col items-center gap-3 rounded-xl border p-8 text-center">
            <div className="bg-success-muted mb-1 flex size-12 items-center justify-center rounded-xl">
              <Icon name="CheckCircle2" className="text-success-foreground size-6" />
            </div>
            <h1 className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">
              {t('success.title')}
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('success.description')}
            </p>
            <Link href="/establishment/login" className="text-primary mt-2 text-sm">
              {t('success.loginLink')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthShell title={t('title')} subtitle={t('subtitle')}>
      <Form form={form} onSubmit={handleSubmit} className="space-y-5">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('password')}</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('confirmPassword')}</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          disabled={isResetPasswordPending}
          type="submit"
          className="h-11 w-full rounded-lg"
        >
          {isResetPasswordPending ? t('submitButtonLoading') : t('submitButton')}
        </Button>
      </Form>
    </AuthShell>
  );
}
