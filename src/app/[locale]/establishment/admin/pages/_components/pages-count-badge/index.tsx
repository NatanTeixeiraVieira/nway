'use client';

import { pageService } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_services/page.service';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import { PagesQueryKeys } from '../../_constants/query-keys';
import { MAX_PAGES } from '../../page';

export default function PagesCountBadge() {
  const { data: pages } = useQuery({
    queryKey: PagesQueryKeys.findAllEstablishmentPages(),
    queryFn: async () => {
      const response = await pageService.findAllEstablishmentPages();
      return response.data;
    },
  });

  return (
    <Badge variant="neutral" className="h-9 px-3.5 text-sm">
      {pages?.meta.totalItems ?? 0}/{MAX_PAGES}
    </Badge>
  );
}
