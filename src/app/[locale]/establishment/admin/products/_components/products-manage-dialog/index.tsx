'use client';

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
import { format } from 'date-fns';
import {
  CalendarIcon,
  Check,
  ChevronsUpDown,
  DollarSign,
  Percent,
  Upload,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { Category } from '../../../categories/_types/category';
import { TranslationAdminProductsConstants } from '../../_constants/translation';
import { Product } from '../../_types/product';
import { ProductFormData } from '../../_types/product-form-data';
import { useProductManageDialog } from './product-manage-dialog';

interface ProductManageDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  editingProduct: Product | null;
  categories: Category[];
  onSubmit: (data: ProductFormData, images: File[], isEdit: boolean) => void;
  isLoading?: boolean;
}

export default function ProductManageDialog({
  isOpen,
  editingProduct,
  categories,
  onOpenChange,
  onSubmit,
  isLoading = false,
}: ProductManageDialogProps) {
  const t = useGetTranslations(TranslationAdminProductsConstants.path);
  const {
    form,
    uploadedImages,
    openCategories,
    setOpenCategories,
    handleImageUpload,
    removeImage,
    moveImage,
    resetDialog,
    calculatePromotionalPrice,
    handleSubmit,
  } = useProductManageDialog({ editingProduct, categories, onSubmit });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl!">
        <DialogHeader>
          <DialogTitle>
            {editingProduct ? t('editProduct') : t('newProduct')}
          </DialogTitle>
        </DialogHeader>

        <Form
          form={form}
          onSubmit={handleSubmit}
          className="space-y-6 overflow-y-auto"
        >
          <Tabs defaultValue="produto" className="w-full h-145">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="produto">{t('form.productName')}</TabsTrigger>
              <TabsTrigger value="imagens">{t('form.images')}</TabsTrigger>
              <TabsTrigger value="promocao">{t('form.promotion')}</TabsTrigger>
            </TabsList>

            <TabsContent value="produto" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('form.productName')}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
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
                      <FormLabel>{t('form.price')}</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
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

                <FormField
                  control={form.control}
                  name="categories"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>{t('form.categories')}</FormLabel>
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
                                            <X className="h-3 w-3" />
                                          </button>
                                        </Badge>
                                      );
                                    })}
                                  </>
                                )}
                              </div>
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-full p-0" align="start">
                          <Command>
                            <CommandInput placeholder="Buscar categorias..." />
                            <CommandEmpty>
                              Nenhuma categoria encontrada.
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
                                  <Check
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
              </div>
            </TabsContent>

            <TabsContent value="imagens" className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Imagens do Produto</h3>
                  <span className="text-sm text-muted-foreground">
                    {uploadedImages.length}/8 imagens
                  </span>
                </div>

                {uploadedImages.length < 8 && (
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                    <div className="text-center">
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground/50" />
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
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                          />
                        </label>
                        <p className="mt-2 text-xs text-muted-foreground">
                          PNG, JPG e SVG até 5MB (máximo 8 imagens)
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-4 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                          <Image
                            width={100}
                            height={100}
                            src={image}
                            alt={`Produto ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() => removeImage(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            disabled={index === 0}
                            onClick={() => moveImage(index, index - 1)}
                          >
                            ↑
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            disabled={index === uploadedImages.length - 1}
                            onClick={() => moveImage(index, index + 1)}
                          >
                            ↓
                          </Button>
                        </div>
                        {index === 0 && (
                          <Badge
                            className="absolute top-2 left-2"
                            variant="secondary"
                          >
                            {t('form.primaryImage')}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="promocao" className="space-y-4">
              <FormField
                control={form.control}
                name="promotion.active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        {t('form.enablePromotion')}
                      </FormLabel>
                      <div className="text-sm text-muted-foreground">
                        {t('form.promotion')}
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

              {form.watch('promotion.active') && (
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
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="percentage">
                                <div className="flex items-center gap-2">
                                  <Percent className="w-4 h-4" />
                                  {t('form.percentage')}
                                </div>
                              </SelectItem>
                              <SelectItem value="value">
                                <div className="flex items-center gap-2">
                                  <DollarSign className="w-4 h-4" />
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
                      name="promotion.discount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            {form.watch('promotion.type') === 'percentage'
                              ? `${t('form.discount')} (%)`
                              : `${t('form.discount')} (R$)`}
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step={
                                form.watch('promotion.type') === 'percentage'
                                  ? '1'
                                  : '0.01'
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
                      name="promotion.startDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>{t('form.startDate')}</FormLabel>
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
                                    <span>{t('form.startDate')}</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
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
                                initialFocus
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
                      name="promotion.endDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>{t('form.endDate')}</FormLabel>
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
                                    <span>{t('form.endDate')}</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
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
                                initialFocus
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
                    name="promotion.showOldPrice"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">
                            {t('form.showOldPrice')}
                          </FormLabel>
                          <div className="text-sm text-muted-foreground">
                            {t('form.showOldPrice')}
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

                  {(form.watch('promotion.discount') ?? 0) > 0 &&
                    form.watch('price') > 0 && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">
                            {t('form.promotion')} Preview
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              {form.watch('promotion.showOldPrice') && (
                                <span className="text-sm text-muted-foreground line-through">
                                  R$ {form.watch('price').toFixed(2)}
                                </span>
                              )}
                              <span className="text-lg font-bold text-primary">
                                R${' '}
                                {calculatePromotionalPrice(
                                  form.watch('price'),
                                  form.watch('promotion.type')!,
                                  form.watch('promotion.discount')!,
                                ).toFixed(2)}
                              </span>
                            </div>
                            <Badge variant="destructive">
                              {form.watch('promotion.type') === 'percentage'
                                ? `${form.watch('promotion.discount')}% OFF`
                                : `R$ ${form.watch('promotion.discount')} OFF`}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                </>
              )}
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={resetDialog}
              disabled={isLoading}
            >
              {t('cancel')}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading
                ? t('saving')
                : editingProduct
                  ? `${t('update')} ${t('form.productName')}`
                  : `${t('create')} ${t('form.productName')}`}
            </Button>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
