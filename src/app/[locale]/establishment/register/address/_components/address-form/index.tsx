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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { Masks } from '@/constants/masks';
import { FindAllStatesReponse } from '@/types/states';
import FormActionButtons from '../../../_components/form-action-buttons';
import { useAddressForm } from './address-form';

export type AddressFormProps = {
  states: FindAllStatesReponse;
};

export default function AddressForm({ states }: AddressFormProps) {
  const { form, mutation, citiesData, t, handleCepBlur, handleSubmit } =
    useAddressForm({ states });

  return (
    <Form onSubmit={handleSubmit} className="space-y-4" form={form}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormField
          control={form.control}
          name="postalCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel required className="text-muted-foreground">
                {t('postalCode')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="00000-000"
                  mask={Masks.postalCode}
                  {...field}
                  onBlur={handleCepBlur}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="state"
          render={({ field }) => (
            <FormItem>
              <FormLabel required className="text-muted-foreground">
                {t('state')}
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t('placeholders.state')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {states.items.map(({ id, name }) => (
                    <SelectItem key={id} value={id}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel required className="text-muted-foreground">
                {t('city')}
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t('placeholders.city')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {citiesData?.data.items.map(({ id, name }) => (
                    <SelectItem key={id} value={id}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="neighborhood"
          render={({ field }) => (
            <FormItem>
              <FormLabel required className="text-muted-foreground">
                {t('neighborhood')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.neighborhood')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="street"
          render={({ field }) => (
            <FormItem>
              <FormLabel required className="text-muted-foreground">
                {t('street')}
              </FormLabel>
              <FormControl>
                <Input placeholder={t('placeholders.street')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="streetNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel required className="text-muted-foreground">
                {t('streetNumber')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('placeholders.streetNumber')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="complement"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">
                {t('complement')}
              </FormLabel>
              <FormControl>
                <Input placeholder={t('placeholders.complement')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormActionButtons isPending={mutation.isPending} hiddeBack />
    </Form>
  );
}
