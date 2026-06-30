import { FindAll } from '@/types/pagination';

export type Font = {
  id: string;
  name: string;
};

export type FindAllFonts = FindAll<Font>;

type ConfigurePersonalization = {
  name: string;
  description?: string | null;
  showRelatedProducts: boolean;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textPrimaryColor: string;
  textSecondaryColor: string;
  font: {
    id: string;
    size: number;
  };
};

export type ConfigurePersonalizationRequest = {
  dto: ConfigurePersonalization;
  logoImage: File | null;
  faviconImage: File | null;
};

export type FindPersonalizationSettingsResponse = {
  id: string;
  name: string;
  description: string | null;
  logoImagePath: string | null;
  faviconImagePath: string | null;
  showRelatedProducts: boolean | null;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    backgroundColor: string;
    surfaceColor: string;
    textPrimaryColor: string;
    textSecondaryColor: string;
    font: {
      id: string;
      name: string;
    };
    baseFontSize: number;
  };
};
