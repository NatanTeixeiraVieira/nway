import { EditLockEditor } from '@/services/edit-lock.service';
import { FindAll } from '@/types/pagination';
import { ProjectData } from '@grapesjs/studio-sdk';

export type Content = ProjectData;

type PageContent = Record<string, unknown>;

export type CreatePageRequest = {
  title: string;
  menuLabel: string;
};

export type UpdatePageRequest = {
  id: string;
  content: PageContent;
};

export type ToggleActivePageRequest = {
  id: string;
  isActive: boolean;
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
  isActive: boolean;
  editingBy: EditLockEditor | null;
};

export type FindAllEstablishmentPages = FindAll<SimplePage>;

export type FindPageById = {
  id: string;
  title: string;
  menuLabel: string;
  menuPosition: number;
  templateCode: string | null;
  content: PageContent;
};
