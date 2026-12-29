export type Language = "en" | "ar" | "fa";

export type ProjectCategoryKey =
  | "closet"
  | "tv-stand"
  | "entrance-wall"
  | "kitchen-cabinets"
  | "dressing-room"
  | "coffee-bar"
  | "boys-room"
  | "girls-room";

export interface Project {
  id: string;
  translationGroup: string;
  lang: Language;
  slug: string;
  title: string;
  categoryKey: ProjectCategoryKey;
  category: string;
  location: string;
  completedDate: string;
  featured: boolean;
  summary: string;
  scope: string[];
  materials: string[];
  coverImage: string;
  gallery: string[];
  videoEmbed?: string;
}

export interface CategoryMeta {
  key: ProjectCategoryKey;
  en: string;
  ar: string;
  fa: string;
  count: number;
  enDescription: string;
  arDescription: string;
  faDescription: string;
  previewImage: string;
}

export interface ServiceOffering {
  id: string;
  categoryKey?: ProjectCategoryKey;
  enTitle: string;
  arTitle: string;
  faTitle: string;
  enSummary: string;
  arSummary: string;
  faSummary: string;
  enHighlights: string[];
  arHighlights: string[];
  faHighlights: string[];
  previewImage: string;
}

export interface PageContent {
  title: string;
  subtitle: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}
