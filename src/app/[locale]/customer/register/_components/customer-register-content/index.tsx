'use client';

import { AuthShell } from '@/components/auth-shell';
import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCustomerRegisterContent } from './customer-register-content';

export default function CustomerRegisterContent() {
  const { form, isSubmitting, handleSubmit, t } = useCustomerRegisterContent();

  return (
    <AuthShell
      title={t('title')}
      footer={
        <div className="flex flex-col gap-1.5">
          <p>
            {t('loginQuestion')}{' '}
            <Link href="/customer/login" className="text-primary text-sm">
              {t('loginLink')}
            </Link>
          </p>
          <p>
            {t('establishmentQuestion')}{' '}
            <Link
              href="/establishment/register/address"
              className="text-primary text-sm"
            >
              {t('establishmentLink')}
            </Link>
          </p>
        </div>
      }
    >
            <Form form={form} onSubmit={handleSubmit} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('name')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('placeholders.name')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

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

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('confirmPassword')}</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder={t('placeholders.confirmPassword')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="acceptTerms"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center space-x-2">
                      <FormControl>
                        <Checkbox
                          id="terms"
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <label htmlFor="terms" className="text-sm">
                        <span className="text-destructive">* </span>
                        {t('termsAcceptPrefix')}{' '}
                        <Link href="#" className="text-primary link-animated">
                          {t('termsLink')}
                        </Link>{' '}
                        {t('termsAnd')}{' '}
                        <Link href="#" className="text-primary link-animated">
                          {t('privacyLink')}
                        </Link>
                      </label>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full btn-hero"
                disabled={isSubmitting}
              >
                {isSubmitting ? t('submitButtonLoading') : t('submitButton')}
              </Button>
            </Form>
    </AuthShell>
  );
}
