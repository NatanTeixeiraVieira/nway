'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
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
import { Icon } from '@/components/icon';
import { Switch } from '@/components/ui/switch';
import { Control, useFieldArray, useWatch } from 'react-hook-form';
import { ProductFormData } from '../../_types/product-form-data';

const MAX_OPTIONS = 5;
const MIN_OPTIONS = 2;

type CustomFieldRowProps = {
  control: Control<ProductFormData>;
  index: number;
  onRemove: () => void;
  t: (key: string) => string;
};

export default function CustomFieldRow({
  control,
  index,
  onRemove,
  t,
}: CustomFieldRowProps) {
  const fieldType = useWatch({
    control,
    name: `customFields.${index}.fieldType`,
  });

  const optionsArray = useFieldArray({
    control,
    name: `customFields.${index}.options`,
  });

  return (
    <Card>
      <CardContent className="space-y-4 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="grid flex-1 grid-cols-2 gap-4">
            <FormField
              control={control}
              name={`customFields.${index}.label`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('form.customFieldLabel')}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      maxLength={150}
                      placeholder={t('form.customFieldLabelPlaceholder')}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`customFields.${index}.fieldType`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel required>{t('form.customFieldType')}</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      const currentCount = optionsArray.fields.length;
                      if (value === 'radio' && currentCount < MIN_OPTIONS) {
                        const newOptions = Array.from(
                          { length: MIN_OPTIONS - currentCount },
                          (_, i) => ({
                            label: '',
                            displayOrder: currentCount + i,
                          }),
                        );
                        optionsArray.append(newOptions);
                      }
                    }}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="text">
                        {t('form.customFieldTypeText')}
                      </SelectItem>
                      <SelectItem value="radio">
                        {t('form.customFieldTypeRadio')}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mt-6"
            onClick={onRemove}
          >
            <Icon name="Trash2" className="h-4 w-4" />
          </Button>
        </div>

        <FormField
          control={control}
          name={`customFields.${index}.required`}
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
              <FormLabel className="text-sm font-normal">
                {t('form.customFieldRequired')}
              </FormLabel>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />

        {fieldType === 'radio' && (
          <div className="space-y-2">
            <FormLabel className="text-sm">
              {t('form.customFieldOptions')}
            </FormLabel>

            {optionsArray.fields.map((optionField, optionIndex) => (
              <div key={optionField.id} className="flex items-center gap-2">
                <FormField
                  control={control}
                  name={`customFields.${index}.options.${optionIndex}.label`}
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          {...field}
                          maxLength={100}
                          placeholder={t(
                            'form.customFieldOptionPlaceholder',
                          )}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={optionsArray.fields.length <= MIN_OPTIONS}
                  onClick={() => optionsArray.remove(optionIndex)}
                >
                  <Icon name="Trash2" className="h-4 w-4" />
                </Button>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={optionsArray.fields.length >= MAX_OPTIONS}
              onClick={() =>
                optionsArray.append({
                  label: '',
                  displayOrder: optionsArray.fields.length,
                })
              }
            >
              <Icon name="Plus" className="mr-1 h-4 w-4" />
              {t('form.customFieldAddOption')}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
