import { PageTemplate } from '../../../_types/page-template';
import { contactContent } from './content';
import { contactPreviewCss, contactPreviewHtml } from './preview';

export const contactTemplate: PageTemplate = {
  code: 'contact',
  name: 'Contato',
  description: 'Página de contato com endereço, telefone e horário de funcionamento',
  content: contactContent,
  previewHtml: contactPreviewHtml,
  previewCss: contactPreviewCss,
};
