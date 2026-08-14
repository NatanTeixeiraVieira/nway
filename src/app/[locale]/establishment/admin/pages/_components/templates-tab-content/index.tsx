import PageFormDialog from '../page-form-dialog';
import TemplateCard from '../template-card';
import TemplatePreviewModal from '../template-preview-modal';
import { useTemplatesTabContent } from './templates-tab-content';

export default function TemplatesTabContent() {
  const {
    templates,
    isLimitReached,
    previewTemplate,
    isFormDialogOpen,
    isSubmitting,
    createError,
    handlePreview,
    handleUseTemplate,
    handleCreateSubmit,
    setPreviewTemplate,
    setTemplateToCreate,
  } = useTemplatesTabContent();

  return (
    <>
      <div className="grid gap-4 mt-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <TemplateCard
            key={template.code}
            template={template}
            disabled={isLimitReached}
            onPreview={handlePreview}
            onUseTemplate={handleUseTemplate}
          />
        ))}
      </div>

      <TemplatePreviewModal
        template={previewTemplate}
        disabled={isLimitReached}
        onOpenChange={(open) => {
          if (!open) setPreviewTemplate(null);
        }}
        onUseTemplate={handleUseTemplate}
      />

      <PageFormDialog
        open={isFormDialogOpen}
        onOpenChange={(open) => {
          if (!open) setTemplateToCreate(null);
        }}
        onSubmit={handleCreateSubmit}
        isSubmitting={isSubmitting}
        error={createError}
      />
    </>
  );
}
