'use client';

import { SearchField } from '@/components/search-field';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useGetTranslations } from '@/i18n/get-translations';
import { usePathname } from '@/i18n/navigation';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TranslationCustomerStorefrontConstants } from '../../_constants/translation';

type Props = {
  slug: string;
};

export default function HeaderSearchInput({ slug }: Props) {
  const t = useGetTranslations(TranslationCustomerStorefrontConstants.path);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [value, setValue] = useState(() => searchParams.get('search') ?? '');
  const debouncedValue = useDebouncedValue(value, 400);

  const isCatalogPage = pathname === `/${slug}`;

  useEffect(() => {
    if (!isCatalogPage) return;

    const currentSearch = searchParams.get('search') ?? '';

    if (debouncedValue === currentSearch) return;

    const query = debouncedValue
      ? `?search=${encodeURIComponent(debouncedValue)}`
      : '';

    router.push(`/${slug}${query}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue, isCatalogPage]);

  if (!isCatalogPage) return null;

  return (
    <SearchField
      containerClassName="order-last basis-full sm:order-none sm:w-auto sm:max-w-[380px] sm:flex-1 sm:basis-auto"
      className="bg-background h-[42px]"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      placeholder={t('search.placeholder')}
    />
  );
}
