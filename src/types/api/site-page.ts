import { Lang } from "../core";

export enum SitePage {
  APPRECIATION = "appreciation",
}

export interface ApiSitePageText {
  title: string;
  tagline?: string;
  intro?: string;
}

export interface ApiSitePageSectionText {
  heading: string;
  note?: string;
}

export interface ApiSitePageItemText {
  title: string;
  body: string;
}

export interface ApiSitePageItem {
  id: string;
  text: Record<Lang, ApiSitePageItemText>;
}

export interface ApiSitePageSection {
  id: string;
  text: Record<Lang, ApiSitePageSectionText>;
  items: ApiSitePageItem[];
}

export interface ApiSitePageContent {
  page: Record<Lang, ApiSitePageText>;
  sections: ApiSitePageSection[];
}

export interface ApiSitePageGet {
  page: SitePage;
  editable: boolean;
  version: string;
  content: ApiSitePageContent | null;
}

export interface ApiSitePagePut {
  version: string;
  content: ApiSitePageContent;
}

export interface ApiSitePagePutResponse extends ApiSitePageGet {
  content: ApiSitePageContent;
  cdnCacheSeconds: number;
}

export type SitePageSaveErrorCode =
  | "not_editable"
  | "version_conflict"
  | "duplicate_id"
  | "blank_page_text"
  | "blank_heading"
  | "blank_title"
  | "blank_body"
  | "missing_items";

export interface ApiSitePageSaveError {
  message: string;
  code: SitePageSaveErrorCode;
  sectionId?: string;
  itemId?: string;
  field?:
    | keyof ApiSitePageText
    | keyof ApiSitePageSectionText
    | keyof ApiSitePageItemText;
  lang?: Lang;
}
