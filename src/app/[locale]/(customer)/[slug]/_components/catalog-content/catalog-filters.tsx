import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { Translator } from '@/types/validations';
import { formatCurrency } from '@/utils/format-currency';
import { CategoryPublicItem } from '../../_types/category-public';
import { PriceRange } from '../../_types/product-public';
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

const chipClass = (isActive: boolean) =>
  cn(
    'inline-flex h-9 items-center rounded-md px-3.5 text-[13.5px] transition-colors',
    isActive
      ? 'bg-brand font-semibold text-white'
      : 'bg-card hover:bg-secondary border text-foreground/85',
  );

/** Horizontal filter row sitting above the product grid, per the v4 layout. */
export default function CatalogFilters({
  t,
  categories,
  categoryId,
  onCategoryChange,
  priceRange,
  priceDraft,
  onPriceDraftChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
      <button
        type="button"
        onClick={() => onCategoryChange(ALL_OPTION_VALUE)}
        className={chipClass(categoryId === '')}
      >
        {t('catalog.filters.allCategories')}
      </button>

      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onCategoryChange(category.id)}
          className={chipClass(categoryId === category.id)}
        >
          {category.name}
        </button>
      ))}

      {priceRange && priceDraft && (
        <div className="ml-auto flex items-center gap-3.5">
          <span className="text-muted-foreground-soft text-[13.5px] whitespace-nowrap">
            {t('catalog.filters.priceRange')}
          </span>
          <Slider
            min={priceRange.min}
            max={priceRange.max}
            step={1}
            value={priceDraft}
            onValueChange={(value) =>
              onPriceDraftChange(value as [number, number])
            }
            className="w-[150px]"
          />
          <span className="text-[13.5px] font-medium whitespace-nowrap">
            {formatCurrency(priceDraft[0])} – {formatCurrency(priceDraft[1])}
          </span>
        </div>
      )}
    </div>
  );
}
