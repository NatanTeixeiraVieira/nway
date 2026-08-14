import { ProjectData } from '@grapesjs/studio-sdk';

export type PageTemplate = {
  code: string;
  name: string;
  description: string;
  content: ProjectData;
  previewHtml: string;
  previewCss: string;
};
