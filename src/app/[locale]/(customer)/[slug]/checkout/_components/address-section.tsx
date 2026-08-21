'use client';

import { Icon } from '@/components/icon';
import { SectionCard } from '@/components/section-card';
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
import { FetcherResponse } from '@/services/api';
import { Translator } from '@/types/validations';
import { FindAllCitiesByStateId } from '@/types/city';
import { FindAllStatesReponse } from '@/types/states';
import { FocusEvent } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { CustomerAddressFormData } from '@/app/[locale]/customer/settings/_types/customer-address-form-data';
import { CustomerAddress } from '../../_types/customer-address';

const formatPostalCode = (postalCode: string) =>
  postalCode.replace(/(\d{5})(\d{3})/, '$1-$2');

type Props = {
  t: Translator;
  defaultAddress: CustomerAddress | null;
  hasDefaultAddress: boolean;
  form: UseFormReturn<CustomerAddressFormData>;
  onCepBlur: (event: FocusEvent<HTMLInputElement>) => void;
  statesData: FetcherResponse<FindAllStatesReponse> | undefined;
  citiesData: FetcherResponse<FindAllCitiesByStateId> | undefined;
};

export default function AddressSection({
  t,
  defaultAddress,
  hasDefaultAddress,
  form,
  onCepBlur,
  statesData,
  citiesData,
}: Props) {
  return (
    <SectionCard
      title={
        <span className="flex items-center gap-2">
          <Icon name="MapPin" className="text-muted-foreground size-[17px]" />
          {t('address.title')}
        </span>
      }
    >
        {hasDefaultAddress && defaultAddress ? (
          <div className="border-primary bg-accent-subtle flex flex-col gap-1 rounded-lg border px-4.5 py-4">
            <span className="text-[14.5px] font-semibold">
              {defaultAddress.name}
            </span>
            <p className="text-muted-foreground text-[13.5px] leading-relaxed">
              {defaultAddress.street}
              {defaultAddress.streetNumber
                ? `, ${defaultAddress.streetNumber}`
                : ''}
              {defaultAddress.complement ? ` - ${defaultAddress.complement}` : ''}
            </p>
            <p className="text-muted-foreground text-[13.5px] leading-relaxed">
              {[
                defaultAddress.neighborhood,
                `${defaultAddress.city.name}/${defaultAddress.city.stateUf}`,
              ]
                .filter(Boolean)
                .join(' - ')}
            </p>
            <p className="text-muted-foreground-soft text-[13px]">
              {t('address.postalCodeLabel')}:{' '}
              {formatPostalCode(defaultAddress.postalCode)}
            </p>
          </div>
        ) : (
          <Form form={form} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('address.form.name')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('address.form.namePlaceholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="postalCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('address.form.postalCode')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="00000-000"
                        mask={Masks.postalCode}
                        {...field}
                        onBlur={onCepBlur}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="street"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('address.form.street')}</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="streetNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('address.form.streetNumber')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                    <FormLabel>{t('address.form.complement')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('address.form.complementPlaceholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="neighborhood"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('address.form.neighborhood')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('address.form.city')}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue />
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

              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel required>{t('address.form.state')}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="UF" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {statesData?.data.items.map(({ id, uf }) => (
                          <SelectItem key={id} value={id}>
                            {uf}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </Form>
        )}
    </SectionCard>
  );
}
