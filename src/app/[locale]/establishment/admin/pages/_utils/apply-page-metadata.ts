import { ProjectData } from '@grapesjs/studio-sdk';

type PageMetadata = {
  name: string;
  title: string;
};

export const applyPageMetadata = (
  content: ProjectData,
  { name, title }: PageMetadata,
): ProjectData => {
  const cloned = structuredClone(content);
  const pages = (cloned.pages ?? []) as Array<Record<string, unknown>>;

  if (pages[0]) {
    pages[0].name = name;
    pages[0].settings = {
      ...(pages[0].settings as Record<string, unknown> | undefined),
      title,
    };
  }

  cloned.pages = pages;

  return cloned;
};
