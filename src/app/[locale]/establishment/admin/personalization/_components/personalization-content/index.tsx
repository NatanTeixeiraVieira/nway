'use client';

import { EditLockNotice } from '@/components/edit-lock-notice';
import { PageHeading } from '@/components/page-heading';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Icon } from '@/components/icon';
import Image from 'next/image';
import { FindAllFonts } from '../../_types/personalization';
import { PersonalizationFormData } from '../../_types/personalization-form-data';
import { UnsavedChangesDialog } from '@/components/unsaved-changes-dialog';
import { usePersonalizationContent } from './personalization-content';

const colorFieldNames: Array<keyof PersonalizationFormData> = [
  'primaryColor',
  'secondaryColor',
  'accentColor',
  'backgroundColor',
  'surfaceColor',
  'textPrimaryColor',
  'textSecondaryColor',
];

const fontSizeOptions: PersonalizationFormData['baseFontSize'][] = [
  '14',
  '16',
  '18',
  '20',
];

export type PersonalizationProps = {
  fonts: FindAllFonts;
};

export function Personalization({ fonts }: PersonalizationProps) {
  const {
    t,
    editLock,
    baseFontSize,
    fontFamily,
    form,
    logoPreview,
    faviconPreview,
    handleLogoChange,
    handleFaviconChange,
    isCreating,
    handleSubmit,
    unsavedChangesGuard,
  } = usePersonalizationContent({ fonts });

  return (
    <div className="flex flex-col gap-8">
      <PageHeading
        size="lg"
        title={t('page.title')}
        description={t('page.description')}
      />

      <EditLockNotice
        status={editLock.status}
        holder={editLock.holder}
        idleExpiresAt={editLock.idleExpiresAt}
        onRetry={editLock.retry}
      />

      <Form form={form} onSubmit={handleSubmit}>
        <Tabs defaultValue="colors" className="w-full gap-7">
          <TabsList variant="line">
            <TabsTrigger value="colors">{t('tabs.colors')}</TabsTrigger>
            <TabsTrigger value="typography">{t('tabs.typography')}</TabsTrigger>
            <TabsTrigger value="visualIdentity">
              {t('tabs.visualIdentity')}
            </TabsTrigger>
            <TabsTrigger value="behavior">{t('tabs.behavior')}</TabsTrigger>
          </TabsList>

          <fieldset disabled={editLock.isReadOnly} className="contents">
            <TabsContent value="colors" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>{t('colorsCard.title')}</CardTitle>
                  <CardDescription>
                    {t('colorsCard.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {colorFieldNames.map((name) => (
                      <FormField
                        key={name}
                        control={form.control}
                        name={name}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel required>
                              {t(`colorFields.${name}.label`)}
                            </FormLabel>
                            <div className="flex gap-2 items-center">
                              <FormControl>
                                <Input
                                  type="color"
                                  value={field.value}
                                  onChange={(e) =>
                                    field.onChange(e.target.value)
                                  }
                                  className="w-20 cursor-pointer"
                                />
                              </FormControl>
                              <FormControl>
                                <Input
                                  type="text"
                                  value={field.value}
                                  onChange={(e) =>
                                    field.onChange(e.target.value)
                                  }
                                  placeholder={field.value}
                                  className="flex-1"
                                />
                              </FormControl>
                            </div>
                            <FormDescription>
                              {t(`colorFields.${name}.description`)}
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </fieldset>

          <fieldset disabled={editLock.isReadOnly} className="contents">
            <TabsContent value="typography" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>{t('typographyCard.title')}</CardTitle>
                  <CardDescription>
                    {t('typographyCard.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="font"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel required>
                          {t('typographyCard.fontLabel')}
                        </FormLabel>
                        <FormControl>
                          <Select
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue
                                placeholder={t(
                                  'typographyCard.fontPlaceholder',
                                )}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              {fonts.items.map((font) => (
                                <SelectItem key={font.id} value={font.id}>
                                  {font.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="baseFontSize"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel required>
                          {t('typographyCard.fontSizeLabel')}
                        </FormLabel>
                        <FormControl>
                          <Select
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue
                                placeholder={t(
                                  'typographyCard.fontSizePlaceholder',
                                )}
                              />
                            </SelectTrigger>
                            <SelectContent>
                              {fontSizeOptions.map((option) => (
                                <SelectItem key={option} value={option}>
                                  {option}px
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="p-4 border rounded-lg bg-muted/30">
                    <p className="text-sm font-medium mb-2">
                      {t('typographyCard.previewTitle')}
                    </p>
                    <div
                      style={{
                        fontFamily: fonts.items.find(
                          ({ id }) => id === fontFamily,
                        )?.name,
                        fontSize: `${baseFontSize}px`,
                      }}
                    >
                      <h1 className="text-2xl font-bold mb-2">
                        {t('typographyCard.previewExampleTitle')}
                      </h1>
                      <p className="mb-2">
                        {t('typographyCard.previewParagraphPrefix')}{' '}
                        {fonts.items.find(({ id }) => id === fontFamily)?.name}{' '}
                        {t('typographyCard.previewParagraphMiddle')}{' '}
                        {baseFontSize}px.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {t('typographyCard.previewSecondaryText')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </fieldset>

          <fieldset disabled={editLock.isReadOnly} className="contents">
            <TabsContent value="visualIdentity" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>{t('visualIdentityCard.title')}</CardTitle>
                  <CardDescription>
                    {t('visualIdentityCard.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel required>
                          {t('visualIdentityCard.nameLabel')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            {...field}
                            placeholder={t(
                              'visualIdentityCard.namePlaceholder',
                            )}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {t('visualIdentityCard.descriptionLabel')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            {...field}
                            placeholder={t(
                              'visualIdentityCard.descriptionPlaceholder',
                            )}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="logo"
                    render={() => {
                      return (
                        <FormItem>
                          <FormLabel>
                            {t('visualIdentityCard.logoLabel')}
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="file"
                              accept="image/jpeg,image/png"
                              onChange={(e) =>
                                handleLogoChange(e.target.files?.[0] ?? null)
                              }
                            />
                          </FormControl>
                          <FormMessage />
                          <div className="mt-3 w-20 h-20 border rounded-lg flex items-center justify-center bg-muted/30">
                            {logoPreview && (
                              <Image
                                src={logoPreview}
                                alt={t('visualIdentityCard.logoAlt')}
                                width={80}
                                height={80}
                                className="object-cover"
                              />
                            )}
                            {!logoPreview && (
                              <Icon
                                name="Upload"
                                className="h-8 w-8 text-muted-foreground"
                              />
                            )}
                          </div>
                        </FormItem>
                      );
                    }}
                  />

                  <FormField
                    control={form.control}
                    name="favicon"
                    render={() => (
                      <FormItem>
                        <FormLabel>
                          {t('visualIdentityCard.faviconLabel')}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept="image/png"
                            onChange={(e) =>
                              handleFaviconChange(e.target.files?.[0] ?? null)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                        <div className="mt-3 w-12 h-12 border rounded flex items-center justify-center bg-muted/30">
                          {faviconPreview && (
                            <Image
                              src={faviconPreview}
                              alt={t('visualIdentityCard.faviconAlt')}
                              width={80}
                              height={80}
                              className="object-cover"
                            />
                          )}
                          {!faviconPreview && (
                            <Icon
                              name="Upload"
                              className="h-8 w-8 text-muted-foreground"
                            />
                          )}
                        </div>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </fieldset>

          <fieldset disabled={editLock.isReadOnly} className="contents">
            <TabsContent value="behavior" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>{t('behaviorCard.title')}</CardTitle>
                  <CardDescription>
                    {t('behaviorCard.description')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="showRelatedProducts"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            {t('behaviorCard.showRelatedProductsLabel')}
                          </FormLabel>
                          <FormDescription>
                            {t('behaviorCard.showRelatedProductsDescription')}
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </fieldset>
        </Tabs>

        <div className="flex mt-4 justify-end">
          <Button
            type="submit"
            size="lg"
            disabled={isCreating || editLock.isReadOnly}
          >
            {t('submitButton')}
          </Button>
        </div>
      </Form>

      <UnsavedChangesDialog
        open={unsavedChangesGuard.isLeaveDialogOpen}
        onConfirm={unsavedChangesGuard.confirmLeave}
        onCancel={unsavedChangesGuard.cancelLeave}
      />
    </div>
  );
}
