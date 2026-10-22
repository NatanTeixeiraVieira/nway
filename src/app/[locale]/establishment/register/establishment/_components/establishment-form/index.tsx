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
import { useEstablishmentForm } from './establishment-form';

export default function EstablishmentForm() {
  const {
    form,
    mutation,
    handleCnpjBlur,
    handleUrlSlugChange,
    t,
    handleSubmit,
  } = useEstablishmentForm();

  return (
    <Form form={form} onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-6 md:grid-cols-2">
        <FormField
          control={form.control}
          name={'cnpj'}
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('cnpj')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.cnpj')}
                  mask={Masks.cnpj}
                  {...field}
                  onBlur={handleCnpjBlur}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="legalName"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('socialReason')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.socialReason')}
                  readOnly
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField
          control={form.control}
          name="establishmentName"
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>{t('phoneNumber')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.phoneNumber')}
                  mask={Masks.phoneNumber}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="urlSlug"
        render={({ field }) => (
          <FormItem>
            <FormLabel required>{t('url')}</FormLabel>
            <div className="flex items-stretch overflow-hidden rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
              <div className="flex items-center bg-muted px-3 text-sm text-muted-foreground">
                https://usenway.com/br/
              </div>
              <Input
                placeholder={t('placeholders.url')}
                maxLength={150}
                {...field}
                onChange={(event) => handleUrlSlugChange(event, field.onChange)}
                className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {t('urlHelperText')}
            </p>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormActionButtons isPending={mutation.isPending} />
    </Form>
  );
}
