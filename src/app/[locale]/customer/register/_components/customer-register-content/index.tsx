'use client';

import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { ShoppingBag } from 'lucide-react';
import { useCustomerRegisterContent } from './customer-register-content';

type Props = {
  slug: string;
};

export default function CustomerRegisterContent({ slug }: Props) {
  const { form, isSubmitting, handleSubmit, t } = useCustomerRegisterContent({
    slug,
  });

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="card-elevated">
          <CardHeader className="text-center">
            <ShoppingBag className="h-8 w-8 text-white" />
            <CardTitle className="text-2xl">{t('title')}</CardTitle>
          </CardHeader>

          <CardContent>
            <Form form={form} onSubmit={handleSubmit} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('name')}</FormLabel>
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

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('confirmPassword')}</FormLabel>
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

            <div className="mt-6 text-center">
              <p className="text-muted-foreground">
                {t('loginQuestion')}{' '}
                <Link
                  href={`/${slug}/login`}
                  className="text-primary font-medium link-animated"
                >
                  {t('loginLink')}
                </Link>
              </p>
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm text-muted-foreground">
                {t('establishmentQuestion')}{' '}
                <Link
                  href="/cadastro/estabelecimento"
                  className="text-primary link-animated"
                >
                  {t('establishmentLink')}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
