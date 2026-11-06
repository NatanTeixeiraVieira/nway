'use client';

import { Icon } from '@/components/icon';
import { EditLockNotice } from '@/components/edit-lock-notice';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useGetTranslations } from '@/i18n/get-translations';
import { cn } from '@/lib/utils';
import { closestCenter, DndContext } from '@dnd-kit/core';
import { rectSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { format } from 'date-fns';
import { Category } from '../../../categories/_types/category';
import { TranslationAdminProductsConstants } from '../../_constants/translation';
import { ProductFormData } from '../../_types/product-form-data';
import CustomFieldRow from './custom-field-row';
import {
  ProductDialogTab,
  PRODUCT_MAX_IMAGES,
  useProductManageDialog,
} from './product-manage-dialog';
import { UnsavedChangesDialog } from '@/components/unsaved-changes-dialog';
import SortableProductImage from './sortable-product-image';

export type ProductManageDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  editingProductId: string | null;
  categories: Category[];
  onSubmit: (
    data: ProductFormData,
    images: File[],
    isEdit: boolean,
    headers?: Record<string, string>,
  ) => void;
  isLoading?: boolean;
  error?: Error | null;
};

export default function ProductManageDialog({
  isOpen,
  editingProductId,
  categories,
  onOpenChange,
  onSubmit,
  isLoading = false,
  error,
}: ProductManageDialogProps) {
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  const {
    form,
    editLock,
    isReadOnly,
    customFieldsArray,
    uploadedImages,
    imageError,
    activeTab,
    setActiveTab,
    tabsWithErrors,
    openCategories,
    isPromotionActive,
    price,
    promotionShowOriginal,
    promotionStartAt,
    promotionType,
    promotionValue,
    setOpenCategories,
    handlePromotionToggle,
    handleImageUpload,
    removeImage,
    imageDragSensors,
    handleImageDragStart,
    handleImageDragOver,
    handleImageDragEnd,
    calculatePromotionalPrice,
    handleSubmit,
    handleDialogOpenChange,
    isDiscardDialogOpen,
    setIsDiscardDialogOpen,
    handleConfirmDiscard,
  } = useProductManageDialog({
    isOpen,
    onOpenChange,
    editingProductId,
    onSubmit,
    error,
  });

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogOpenChange}>
      <DialogContent className="max-w-4xl!">
        <DialogHeader>
          <DialogTitle>
            {editingProductId ? t('editProduct') : t('newProduct')}
          </DialogTitle>
        </DialogHeader>

        <Form
          form={form}
          onSubmit={handleSubmit}
          className="space-y-6 overflow-y-auto"
        >
          {editingProductId && (
            <EditLockNotice
              status={editLock.status}
              holder={editLock.holder}
              idleExpiresAt={editLock.idleExpiresAt}
              onRetry={editLock.retry}
            />
          )}

          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as ProductDialogTab)}
            className="w-full h-145"
          >
            <TabsList className="grid w-full grid-cols-4">
              {(
                [
                  ['produto', t('form.productName')],
                  ['imagens', t('form.images')],
                  ['promocao', t('form.promotion')],
                  ['campos-personalizados', t('form.customFields')],
                ] as const
              ).map(([tab, label]) => (
                <TabsTrigger key={tab} value={tab}>
                  {label}
                  {tabsWithErrors.has(tab) && (
                    <span
                      aria-hidden
                      className="ml-1.5 size-1.5 rounded-full bg-destructive"
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="produto" className="space-y-4">
              <fieldset disabled={isReadOnly} className="contents">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel required>{t('form.productName')}</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            maxLength={250}
                            placeholder={t('form.productNamePlaceholder')}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel required>{t('form.price')}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            step="0.01"
                            min={0.01}
                            max={999999.99}
                            placeholder={t('form.pricePlaceholder')}
                            {...field}
                            onChange={(e) =>
                              field.onChange(parseFloat(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('form.description')}</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={3}
                          maxLength={5000}
                          placeholder={t('form.descriptionPlaceholder')}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4 items-center">
                  <FormField
                    control={form.control}
                    name="canBeReviewed"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 py-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            {t('form.canBeReviewed')}
                          </FormLabel>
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

                  <FormField
                    control={form.control}
                    name="categories"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel required>{t('form.categories')}</FormLabel>
                        <Popover
                          open={openCategories}
                          onOpenChange={setOpenCategories}
                        >
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                role="combobox"
                                aria-expanded={openCategories}
                                className="justify-between h-auto min-h-10 p-3"
                              >
                                <div className="flex flex-wrap gap-1">
                                  {field.value.length === 0 ? (
                                    <span className="text-muted-foreground">
                                      Selecionar categorias...
                                    </span>
                                  ) : (
                                    <>
                                      {field.value.map((categoryId) => {
                                        const category = categories.find(
                                          (c) => c.id === categoryId,
                                        );
                                        return (
                                          <Badge
                                            key={categoryId}
                                            variant="secondary"
                                            className="text-xs"
                                          >
                                            {category?.name}
                                            <button
                                              type="button"
                                              className="ml-1 hover:bg-secondary-foreground/20 rounded-full"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                field.onChange(
                                                  field.value.filter(
                                                    (id) => id !== categoryId,
                                                  ),
                                                );
                                              }}
                                            >
                                              <Icon
                                                name="X"
                                                className="h-3 w-3"
                                              />
                                            </button>
                                          </Badge>
                                        );
                                      })}
                                    </>
                                  )}
                                </div>
                                <Icon
                                  name="ChevronsUpDown"
                                  className="ml-2 h-4 w-4 shrink-0 opacity-50"
                                />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-full p-0" align="start">
                            <Command>
                              <CommandInput
                                placeholder={t(
                                  'form.searchCategoriesPlaceholder',
                                )}
                              />
                              <CommandEmpty>
                                {t('form.noCategoriesFound')}
                              </CommandEmpty>
                              <CommandGroup className="max-h-64 overflow-y-auto">
                                {categories.map((category) => (
                                  <CommandItem
                                    key={category.id}
                                    value={category.name}
                                    onSelect={() => {
                                      if (field.value.includes(category.id)) {
                                        field.onChange(
                                          field.value.filter(
                                            (id) => id !== category.id,
                                          ),
                                        );
                                      } else {
                                        field.onChange([
                                          ...field.value,
                                          category.id,
                                        ]);
                                      }
                                    }}
                                  >
                                    <Icon
                                      name="Check"
                                      className={`mr-2 h-4 w-4 ${
                                        field.value.includes(category.id)
                                          ? 'opacity-100'
                                          : 'opacity-0'
                                      }`}
                                    />
                                    {category.name}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </Command>
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="active"
                    render={({ field }) => (
                      <FormItem className="flex h-fit flex-row items-center justify-between rounded-lg border p-4 py-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            {t('form.status')}
                          </FormLabel>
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
                </div>
              </fieldset>
            </TabsContent>

            <TabsContent value="imagens" className="space-y-4">
              <fieldset disabled={isReadOnly} className="contents">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">
                      {t('form.imagesTitle')}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {uploadedImages.length}/{PRODUCT_MAX_IMAGES}{' '}
                      {t('form.imagesCountSuffix')}
                    </span>
                  </div>

                  {imageError && (
                    <p role="alert" className="text-destructive text-xs">
                      {imageError}
                    </p>
                  )}

                  {uploadedImages.length < PRODUCT_MAX_IMAGES && (
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                      <div className="text-center">
                        <Icon
                          name="Upload"
                          className="mx-auto h-12 w-12 text-muted-foreground/50"
                        />
                        <div className="mt-4">
                          <label
                            htmlFor="image-upload"
                            className="cursor-pointer"
                          >
                            <span className="mt-2 block text-sm font-medium text-primary hover:text-primary/80">
                              {t('form.addImages')}
                            </span>
                            <input
                              id="image-upload"
                              type="file"
                              multiple
                              accept="image/jpeg,image/png"
                              className="hidden"
                              onChange={handleImageUpload}
                            />
                          </label>
                          <p className="mt-2 text-xs text-muted-foreground">
                            {t('form.imagesHelper')}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {uploadedImages.length > 0 && (
                    <DndContext
                      sensors={imageDragSensors}
                      collisionDetection={closestCenter}
                      onDragStart={handleImageDragStart}
                      onDragOver={handleImageDragOver}
                      onDragEnd={handleImageDragEnd}
                    >
                      <SortableContext
                        items={uploadedImages}
                        strategy={rectSortingStrategy}
                      >
                        <div className="grid grid-cols-4 gap-4">
                          {uploadedImages.map((image, index) => (
                            <SortableProductImage
                              key={image}
                              id={image}
                              index={index}
                              isPrimary={index === 0}
                              primaryLabel={t('form.primaryImage')}
                              dragLabel={t('form.dragImage')}
                              removeLabel={t('form.removeImage')}
                              onRemove={() => removeImage(index)}
                              disabled={isReadOnly}
                            />
                          ))}
                        </div>
                      </SortableContext>
                    </DndContext>
                  )}
                </div>
              </fieldset>
            </TabsContent>

            <TabsContent value="promocao" className="space-y-4">
              <fieldset disabled={isReadOnly} className="contents">
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">
                      {t('form.enablePromotion')}
                    </FormLabel>
                    <div className="text-sm text-muted-foreground">
                      {t('form.promotion')}
                    </div>
                  </div>
                  <Switch
                    checked={isPromotionActive}
                    onCheckedChange={handlePromotionToggle}
                  />
                </FormItem>

                {isPromotionActive && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="promotion.type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('form.promotionType')}</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="percent">
                                  <div className="flex items-center gap-2">
                                    <Icon name="Percent" className="w-4 h-4" />
                                    {t('form.percent')}
                                  </div>
                                </SelectItem>
                                <SelectItem value="value">
                                  <div className="flex items-center gap-2">
                                    <Icon
                                      name="DollarSign"
                                      className="w-4 h-4"
                                    />
                                    {t('form.fixedValue')}
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="promotion.value"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {promotionType === 'percent'
                                ? `${t('form.discount')} (%)`
                                : `${t('form.discount')} (R$)`}
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min={0}
                                max={promotionType === 'percent' ? 100 : price}
                                step={
                                  promotionType === 'percent' ? '1' : '0.01'
                                }
                                {...field}
                                onChange={(e) =>
                                  field.onChange(parseFloat(e.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="promotion.startAt"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>{t('form.startAt')}</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant="outline"
                                    className={cn(
                                      'w-full pl-3 text-left font-normal',
                                      !field.value && 'text-muted-foreground',
                                    )}
                                  >
                                    {field.value ? (
                                      format(field.value, 'dd/MM/yyyy')
                                    ) : (
                                      <span>{t('form.startAt')}</span>
                                    )}
                                    <Icon
                                      name="Calendar"
                                      className="ml-auto h-4 w-4 opacity-50"
                                    />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent
                                className="w-auto p-0"
                                align="start"
                              >
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  autoFocus
                                  disabled={{ before: new Date() }}
                                  className="pointer-events-auto"
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="promotion.endAt"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>{t('form.endAt')}</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant="outline"
                                    className={cn(
                                      'w-full pl-3 text-left font-normal',
                                      !field.value && 'text-muted-foreground',
                                    )}
                                  >
                                    {field.value ? (
                                      format(field.value, 'dd/MM/yyyy')
                                    ) : (
                                      <span>{t('form.endAt')}</span>
                                    )}
                                    <Icon
                                      name="Calendar"
                                      className="ml-auto h-4 w-4 opacity-50"
                                    />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent
                                className="w-auto p-0"
                                align="start"
                              >
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  autoFocus
                                  disabled={{
                                    before: promotionStartAt ?? new Date(),
                                  }}
                                  className="pointer-events-auto"
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="promotion.showOriginal"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">
                              {t('form.showOriginal')}
                            </FormLabel>
                            <div className="text-sm text-muted-foreground">
                              {t('form.showOriginal')}
                            </div>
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

                    {(promotionValue ?? 0) > 0 && price > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">
                            {t('form.promotion')} Preview
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              {promotionShowOriginal && (
                                <span className="text-sm text-muted-foreground line-through">
                                  R$ {price.toFixed(2)}
                                </span>
                              )}
                              <span className="text-lg font-bold text-primary">
                                R${' '}
                                {calculatePromotionalPrice(
                                  price,
                                  promotionType!,
                                  promotionValue!,
                                ).toFixed(2)}
                              </span>
                            </div>
                            <Badge variant="destructive">
                              {promotionType === 'percent'
                                ? `${promotionValue}% OFF`
                                : `R$ ${promotionValue} OFF`}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </>
                )}
              </fieldset>
            </TabsContent>

            <TabsContent value="campos-personalizados" className="space-y-4">
              <fieldset disabled={isReadOnly} className="contents">
                {customFieldsArray.fields.map((field, index) => (
                  <CustomFieldRow
                    key={field.id}
                    control={form.control}
                    index={index}
                    onRemove={() => customFieldsArray.remove(index)}
                    t={t}
                  />
                ))}

                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    customFieldsArray.append({
                      label: '',
                      fieldType: 'text',
                      required: false,
                      displayOrder: customFieldsArray.fields.length,
                      options: [],
                    })
                  }
                >
                  {t('form.addCustomField')}
                </Button>
              </fieldset>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleDialogOpenChange(false)}
              disabled={isLoading}
            >
              {t('cancel')}
            </Button>
            {!isReadOnly && (
              <Button type="submit" disabled={isLoading}>
                {isLoading
                  ? t('saving')
                  : editingProductId
                    ? `${t('update')} ${t('form.product')}`
                    : `${t('create')} ${t('form.product')}`}
              </Button>
            )}
          </div>
        </Form>
      </DialogContent>

      <UnsavedChangesDialog
        open={isDiscardDialogOpen}
        onConfirm={handleConfirmDiscard}
        onCancel={() => setIsDiscardDialogOpen(false)}
      />
    </Dialog>
  );
}
