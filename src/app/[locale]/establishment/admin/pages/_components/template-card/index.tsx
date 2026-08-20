import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/icon';
import { useGetTranslations } from '@/i18n/get-translations';
import { TranslationAdminPagesConstants } from '../../_constants/translation';
import { PageTemplate } from '../../_types/page-template';

type TemplateCardProps = {
  template: PageTemplate;
  disabled: boolean;
  onPreview: (template: PageTemplate) => void;
  onUseTemplate: (template: PageTemplate) => void;
};

export default function TemplateCard({
  template,
  disabled,
  onPreview,
  onUseTemplate,
}: TemplateCardProps) {
  const t = useGetTranslations(TranslationAdminPagesConstants.path);

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onPreview(template)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onPreview(template);
        }
      }}
      className="cursor-pointer transition-shadow hover:shadow-md"
    >
      <CardHeader>
        <div className="flex h-32 items-center justify-center rounded-md bg-gradient-to-br from-muted to-muted/50">
          <Icon name="Layout" className="h-10 w-10 text-muted-foreground" />
        </div>
        <CardTitle className="mt-2">{template.name}</CardTitle>
        <CardDescription>{template.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          className="w-full"
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            onUseTemplate(template);
          }}
        >
          <Icon name="Plus" className="w-4 h-4 mr-2" />
          {t('templates.useTemplateButton')}
        </Button>
      </CardContent>
    </Card>
  );
}
