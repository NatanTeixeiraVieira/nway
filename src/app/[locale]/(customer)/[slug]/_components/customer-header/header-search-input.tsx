'use client';

import { Input } from '@/components/ui/input';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useGetTranslations } from '@/i18n/get-translations';
import { Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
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
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const query = debouncedValue
      ? `?search=${encodeURIComponent(debouncedValue)}`
      : '';

    router.push(`/${slug}${query}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  return (
    <div className="relative max-w-md flex-1">
      <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={t('search.placeholder')}
        className="pl-10"
      />
    </div>
  );
}
