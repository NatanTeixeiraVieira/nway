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
import { Masks } from '@/constants/masks';
import FormActionButtons from '../../../_components/form-action-buttons';
import { useResponsibleForm } from './responsible-form';

export default function ResponsibleForm() {
  const { form, mutation, t, handleSubmit } = useResponsibleForm();

  return (
    <Form form={form} onSubmit={handleSubmit} className="space-y-4">
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel required>{t('responsibleName')}</FormLabel>
            <FormControl>
              <Input
                placeholder={t('placeholders.responsibleName')}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="cpf"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('responsibleCpf')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.responsibleCpf')}
                  mask={Masks.cpf}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('responsiblePhoneNumber')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.responsiblePhoneNumber')}
                  mask={Masks.phoneNumber}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormActionButtons isPending={mutation.isPending} />
    </Form>
  );
}
