import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { CategoryPublicItem } from '../../_types/category-public';
import { PriceRange } from '../../_types/product-public';
import { formatCurrency } from '../../_utils/format-currency';
import { ALL_OPTION_VALUE } from './catalog-content';

type Props = {
  t: Translator;
  categories: CategoryPublicItem[];
  categoryId: string;
  onCategoryChange: (value: string) => void;
  priceRange: PriceRange;
  priceDraft: [number, number] | null;
  onPriceDraftChange: (value: [number, number]) => void;
};

export default function FiltersSidebar({
  t,
  categories,
  categoryId,
  onCategoryChange,
  priceRange,
  priceDraft,
  onPriceDraftChange,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{t('catalog.filters.title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('catalog.filters.categories')}</p>
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => onCategoryChange(ALL_OPTION_VALUE)}
              className={cn(
                'rounded-md px-3 py-2 text-left text-sm',
                categoryId === ''
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent',
              )}
            >
              {t('catalog.filters.allCategories')}
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                className={cn(
                  'rounded-md px-3 py-2 text-left text-sm',
                  categoryId === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent',
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {priceRange && priceDraft && (
          <div className="space-y-3">
            <p className="text-sm font-medium">
              {t('catalog.filters.priceRange')}
            </p>
            <Slider
              min={priceRange.min}
              max={priceRange.max}
              step={1}
              value={priceDraft}
              onValueChange={(value) =>
                onPriceDraftChange(value as [number, number])
              }
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{formatCurrency(priceDraft[0])}</span>
              <span>{formatCurrency(priceDraft[1])}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
