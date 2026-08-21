'use client';

import { Icon } from '@/components/icon';
import { PageHeading } from '@/components/page-heading';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useGetTranslations } from '@/i18n/get-translations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';
import { TranslationAdminSettingsConstants } from './_constants/translation';
import { settingsService } from './_services/settings.service';
import {
  settingsSchemaInfer,
  useSettingsSchema,
} from './_validations/settings-schema';

type SettingsFormData = z.infer<typeof settingsSchemaInfer>;

const ESTABLISHMENT_SETTINGS_QUERY_KEY = ['establishment-settings'];

const Settings = () => {
  const queryClient = useQueryClient();
  const t = useGetTranslations(TranslationAdminSettingsConstants.path);
  const { settingsSchema } = useSettingsSchema();
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);

  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: '',
      description: '',
      slug: '',
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: ESTABLISHMENT_SETTINGS_QUERY_KEY,
    queryFn: async () => {
      const response = await settingsService.findAllEstablishmentSettings();
      return response.data;
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        name: data.name,
        description: data.description ?? '',
        slug: data.slug,
      });
    }
  }, [data, form]);

  const router = useRouter();

  const updateMutation = useMutation({
    mutationFn: settingsService.update,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ESTABLISHMENT_SETTINGS_QUERY_KEY,
      });
      toast.success(t('toasts.saveSuccess'));
    },
    onError: () => {
      toast.error(t('toasts.saveError'));
    },
  });

  const deactivateAccountMutation = useMutation({
    mutationFn: settingsService.deactivateAccount,
    onSuccess: async () => {
      setDeactivateDialogOpen(false);
      toast.success(t('toasts.deactivateSuccess'));
      router.push('/establishment/login');
    },
    onError: () => {
      toast.error(t('toasts.saveError'));
    },
  });

  const onSubmit = (formData: SettingsFormData) => {
    updateMutation.mutate({
      name: formData.name,
      description:
        formData.description.trim() === '' ? null : formData.description,
      slug: formData.slug,
    });
  };

  const handleDeactivateAccount = () => {
    deactivateAccountMutation.mutate();
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        title={t('page.title')}
        description={t('page.description')}
      />

      <Tabs defaultValue="seo" className="gap-7">
        <TabsList variant="line">
          <TabsTrigger value="seo" className="flex items-center gap-2">
            <Icon name="Search" className="h-4 w-4" />
            {t('tabs.seo')}
          </TabsTrigger>
          <TabsTrigger value="account" className="flex items-center gap-2">
            <Icon name="UserX" className="h-4 w-4" />
            {t('tabs.account')}
          </TabsTrigger>
        </TabsList>

        <Form
          form={form}
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <TabsContent value="seo" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon name="FileText" className="h-5 w-5" />
                  {t('seo.cardTitle')}
                </CardTitle>
                <CardDescription>{t('seo.cardDescription')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <Icon name="Loader2" className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <>
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>{t('seo.nameLabel')}</FormLabel>
                          <FormControl>
                            <Input
                              maxLength={150}
                              placeholder={t('seo.namePlaceholder')}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            {t('seo.nameHint')}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('seo.descriptionLabel')}</FormLabel>
                          <FormControl>
                            <Textarea maxLength={160}
                              placeholder={t('seo.descriptionPlaceholder')}
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            {t('seo.descriptionHint')}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="slug"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>{t('seo.slugLabel')}</FormLabel>
                          <FormControl>
                            <Input
                              maxLength={150}
                              placeholder={t('seo.slugPlaceholder')}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            {t('seo.slugHint')}
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
              </CardContent>
            </Card>
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isLoading || updateMutation.isPending}
              >
                {updateMutation.isPending && (
                  <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
                )}
                {updateMutation.isPending
                  ? t('seo.saving')
                  : t('seo.saveButton')}
              </Button>
            </div>
          </TabsContent>
        </Form>

        <TabsContent value="account" className="space-y-4">
          <Card className="border-orange-200 dark:border-orange-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                <Icon name="AlertTriangle" className="h-5 w-5" />
                {t('account.deactivateTitle')}
              </CardTitle>
              <CardDescription>
                {t('account.deactivateDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
                <h4 className="font-medium mb-2">
                  {t('account.warningTitle')}
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• {t('account.warningItem1')}</li>
                  <li>• {t('account.warningItem2')}</li>
                  <li>• {t('account.warningItem3')}</li>
                  <li>• {t('account.warningItem4')}</li>
                </ul>
              </div>
              <Button
                variant="outline"
                className="border-orange-300 text-orange-600 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-950/20"
                onClick={() => setDeactivateDialogOpen(true)}
              >
                {t('account.deactivateButton')}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog Desativar Conta */}
      <AlertDialog
        open={deactivateDialogOpen}
        onOpenChange={setDeactivateDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Icon name="AlertTriangle" className="h-5 w-5 text-orange-600" />
              {t('deactivateDialog.title')}
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-3">
              <p>{t('deactivateDialog.descriptionMain')}</p>
              <p className="font-medium">
                {t('deactivateDialog.descriptionSecondary')}
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t('deactivateDialog.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeactivateAccount}
              className="bg-orange-600 hover:bg-orange-700"
            >
              {t('deactivateDialog.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Settings;
