import { FindAll } from '@/types/pagination';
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

export type SimplePage = {
  id: string;
  title: string;
  menuLabel: string;
  menuPosition: number;
  templateCode: string | null;
  slug: string;
  active: boolean;
};

export type FindAllPages = FindAll<SimplePage>;
