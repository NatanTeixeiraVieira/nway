import { Badge } from '@/components/ui/badge';
import PagesTabs from './_components/pages-tabs';

export const MAX_PAGES = 5;
export const pages = [];

export default function PagesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Páginas Personalizadas</h1>
          <p className="text-muted-foreground mt-2">
            Crie até {MAX_PAGES} páginas customizadas
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {pages.length}/{MAX_PAGES}
        </Badge>
      </div>
      <PagesTabs />
    </div>
  );
}
