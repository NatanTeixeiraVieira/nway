'use client';

import { Store } from 'lucide-react';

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
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-card flex flex-col rounded-lg shadow-sm p-8 ">
          <div className="mb-6 flex justify-center">
            <div className="bg-primary rounded-lg p-3 mb-4">
              <Store className="size-7 text-primary-foreground" />
            </div>
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-xl font-semibold text-card-foreground mb-2">
              {t('title')}{' '}
            </h1>
            <p className="text-sm text-muted-foreground text-center">
              {t(`subtitle`)}
            </p>
          </div>

          <Form form={form} onSubmit={handleSubmit} className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('email')}</FormLabel>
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
                  <FormLabel>{t('password')}</FormLabel>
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

            <Button disabled={isLoginPending} type="submit" className="w-full">
              {isLoginPending ? t('enterButtonLoading') : t('enterButton')}
            </Button>
          </Form>

          <div className="mt-6 flex flex-col items-center gap-2 text-sm">
            <p className="text-muted-foreground">
              {t('registerLinkQuestion')}{' '}
              <Link
                href="/establishment/register/address"
                className="text-primary"
              >
                {t('registerLink')}
              </Link>
            </p>
            <p className="text-muted-foreground">
              {t('customerLoginLinkQuestion')}{' '}
              <Link href="/customer/login" className="text-primary">
                {t('customerLoginLink')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
