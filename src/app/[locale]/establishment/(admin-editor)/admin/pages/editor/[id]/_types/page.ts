import { ProjectData } from '@grapesjs/studio-sdk';

export type Content = ProjectData;

export type CreatePageRequest = {
  title: string;
  menuLabel: string;
  content: Record<string, unknown>;
};

export type CreatePageResponse = {
  id: string;
};
