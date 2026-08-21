'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Icon } from '@/components/icon';
import { Input } from '@/components/ui/input';
import { Masks } from '@/constants/masks';
import { usePersonalDataSection } from './personal-data-section';

export default function PersonalDataSection() {
  const { form, handleSubmit, isLoading, isSubmitting, isCpfEditable, t } =
    usePersonalDataSection();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">{t('loading')}</p>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Icon name="User" className="h-5 w-5" />
          {t('personalData.title')}
        </CardTitle>
        <CardDescription>{t('personalData.subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form form={form} onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('personalData.name')}</FormLabel>
                  <FormControl>
                    <Input {...field} />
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
                  <FormLabel required>{t('personalData.email')}</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="cpf"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('personalData.cpf')}</FormLabel>
                  <FormControl>
                    <Input
                      mask={Masks.cpf}
                      disabled={!isCpfEditable}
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
                  <FormLabel>{t('personalData.phoneNumber')}</FormLabel>
                  <FormControl>
                    <Input mask={Masks.phoneNumber} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? t('personalData.saving')
              : t('personalData.save')}
          </Button>
        </Form>
      </CardContent>
    </Card>
  );
}
