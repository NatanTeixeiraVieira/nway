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
import { useResendVerifyEmailForm } from './resend-verify-email-form';

export default function ResendVerifyEmailForm() {
  const {
    form,
    t,
    isResendVerifyEmailPending,
    isResendVerifyEmailSuccess,
    handleSubmit,
  } = useResendVerifyEmailForm();

  if (isResendVerifyEmailSuccess) {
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
            <Link href="/customer/login" className="text-primary mt-2 text-sm">
              {t('backToLoginLink')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthShell
      title={t('title')}
      subtitle={t('subtitle')}
      footer={
        <Link href="/customer/login" className="text-primary text-sm">
          {t('backToLoginLink')}
        </Link>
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

        <Button
          disabled={isResendVerifyEmailPending}
          type="submit"
          className="h-11 w-full rounded-lg"
        >
          {isResendVerifyEmailPending ? t('sendButtonLoading') : t('sendButton')}
        </Button>
      </Form>
    </AuthShell>
  );
}
