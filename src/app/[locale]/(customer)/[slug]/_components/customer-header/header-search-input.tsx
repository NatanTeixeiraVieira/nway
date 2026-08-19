'use client';

import { SearchField } from '@/components/search-field';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useGetTranslations } from '@/i18n/get-translations';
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

  const [value, setValue] = useState(() => searchParams.get('search') ?? '');
  const debouncedValue = useDebouncedValue(value, 400);

  useEffect(() => {
    const currentSearch = searchParams.get('search') ?? '';

    if (debouncedValue === currentSearch) return;

    const query = debouncedValue
      ? `?search=${encodeURIComponent(debouncedValue)}`
      : '';

    router.push(`/${slug}${query}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  return (
    <SearchField
      containerClassName="hidden max-w-[380px] flex-1 sm:block sm:w-auto"
      className="bg-background h-[42px]"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      placeholder={t('search.placeholder')}
    />
  );
}
