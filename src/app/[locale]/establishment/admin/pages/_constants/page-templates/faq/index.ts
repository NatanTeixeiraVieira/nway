import { PageTemplate } from '../../../_types/page-template';
import { faqContent } from './content';
import { faqPreviewCss, faqPreviewHtml } from './preview';

export const faqTemplate: PageTemplate = {
  code: 'faq',
  name: 'FAQ',
  description: 'Perguntas frequentes dos clientes',
  content: faqContent,
  previewHtml: faqPreviewHtml,
  previewCss: faqPreviewCss,
};
