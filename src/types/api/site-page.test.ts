import { describe, expectTypeOf, it } from "vitest";
import {
  ApiSitePageContent,
  ApiSitePageGet,
  ApiSitePageItem,
  ApiSitePagePut,
  ApiSitePagePutResponse,
  ApiSitePageSection,
  SitePage,
  SitePageSaveErrorCode,
} from "./site-page";
import { Lang, sitePagePath } from "../..";

describe("site page contract", () => {
  it("needs both languages for page, section and item texts", () => {
    expectTypeOf<ApiSitePageContent["page"]>().toHaveProperty(Lang.EN);
    expectTypeOf<ApiSitePageSection["text"]>().toHaveProperty(Lang.DE);
    expectTypeOf<{
      id: string;
      text: { de: { title: string; body: string } };
    }>().not.toExtend<ApiSitePageItem>();
  });

  it("returns null content until something is saved, never after a save", () => {
    expectTypeOf<
      ApiSitePageGet["content"]
    >().toEqualTypeOf<ApiSitePageContent | null>();
    expectTypeOf<
      ApiSitePagePutResponse["content"]
    >().toEqualTypeOf<ApiSitePageContent>();
    expectTypeOf<ApiSitePagePut["version"]>().toEqualTypeOf<
      ApiSitePageGet["version"]
    >();
  });

  it("names every save error", () => {
    expectTypeOf<SitePageSaveErrorCode>().toEqualTypeOf<
      | "not_editable"
      | "version_conflict"
      | "duplicate_id"
      | "blank_page_text"
      | "blank_heading"
      | "blank_title"
      | "blank_body"
      | "missing_items"
    >();
  });

  it("builds the path per page", () => {
    expectTypeOf(sitePagePath).parameter(0).toEqualTypeOf<SitePage>();
    expectTypeOf(sitePagePath(SitePage.APPRECIATION)).toEqualTypeOf<string>();
  });
});
