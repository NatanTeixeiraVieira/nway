'use client';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import FormActionButtons from '../../../_components/form-action-buttons';
import { useLoginForm } from './login-form';

export default function EstablishmentRegisterLoginForm() {
  const { form, isPending, t, handleSubmit } = useLoginForm();

  return (
    <Form form={form} onSubmit={handleSubmit} className="space-y-6">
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

      <FormActionButtons isPending={isPending} />
    </Form>
  );
}
