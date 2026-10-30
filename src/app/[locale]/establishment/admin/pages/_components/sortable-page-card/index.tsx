import { SimplePage } from '@/app/[locale]/establishment/(admin-editor)/admin/pages/editor/[id]/_types/page';
import { EditLockBadge } from '@/components/edit-lock-badge';
import Link from '@/components/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useGetTranslations } from '@/i18n/get-translations';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Icon } from '@/components/icon';
import { TranslationAdminPagesConstants } from '../../_constants/translation';

type SortablePageCardProps = {
  page: SimplePage;
  onDelete: (p: SimplePage) => void;
  onToggleActive: (p: SimplePage) => void;
};

export default function SortablePageCard({
  page,
  onDelete,
  onToggleActive,
}: SortablePageCardProps) {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);
  const {
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
    setNodeRef,
  } = useSortable({ id: page.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : ('auto' as const),
  };
  return (
    <div ref={setNodeRef} style={style}>
      <Card
        className={`flex flex-col transition-shadow ${isDragging ? 'shadow-2xl ring-2 ring-primary' : ''}`}
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              className="touch-none cursor-grab active:cursor-grabbing p-1 -ml-1 rounded hover:bg-muted text-muted-foreground"
              aria-label={t('card.dragLabel')}
              {...attributes}
              {...listeners}
            >
              <Icon name="GripVertical" className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <CardTitle className="truncate">{page.title}</CardTitle>
                <Badge
                  variant={page.isActive ? 'default' : 'secondary'}
                  className="shrink-0"
                >
                  {page.isActive ? t('card.active') : t('card.inactive')}
                </Badge>
                {page.editingBy && (
                  <EditLockBadge
                    holderName={page.editingBy.name}
                    className="shrink-0"
                  />
                )}
              </div>
              <CardDescription className="flex items-center gap-1 text-xs">
                <Icon name="ExternalLink" className="w-3 h-3" />/{page.slug}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          {/* <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {page.description || 'Sem descrição'}
          </p> */}
          {/* <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {page.createdAt.toLocaleDateString('pt-BR')}
            </span>
            <span>•</span>
            <span>Menu: "{page.navText}"</span>
          </div> */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t">
            <Label
              htmlFor={`active-${page.id}`}
              className="text-sm cursor-pointer"
            >
              {t('card.visibleLabel')}
            </Label>
            <Switch
              id={`active-${page.id}`}
              checked={page.isActive}
              onCheckedChange={() => onToggleActive(page)}
            />
          </div>
        </CardContent>
        <CardFooter className="grid grid-cols-2 gap-2 pt-0">
          <Link
            href={`pages/editor/${page.id}`}
            target="_blank"
            animated={false}
            className="opacity-100"
          >
            <Button variant="default" size="sm" className="w-full">
              <Icon name="Pencil" className="w-3.5 h-3.5 mr-1" />
              {t('card.editButton')}
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(page)}
            className="text-destructive hover:text-destructive"
          >
            <Icon name="Trash2" className="w-3.5 h-3.5 mr-1" />
            {t('card.deleteButton')}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
