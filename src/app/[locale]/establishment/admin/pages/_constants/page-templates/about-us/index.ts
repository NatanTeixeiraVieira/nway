import { PageTemplate } from '../../../_types/page-template';
import { aboutUsContent } from './content';
import { aboutUsPreviewCss, aboutUsPreviewHtml } from './preview';

export const aboutUsTemplate: PageTemplate = {
  code: 'about-us',
  name: 'Sobre Nós',
  description: 'Página institucional para contar a história da empresa',
  content: aboutUsContent,
  previewHtml: aboutUsPreviewHtml,
  previewCss: aboutUsPreviewCss,
};
