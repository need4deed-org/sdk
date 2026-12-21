import { describe, expect, expectTypeOf, it } from "vitest";
import {
  Endpoint,
  Lang,
  QueryParamsKeys,
  SearchScope,
  SearchSuggestionCategory,
  type ApiSearchSuggestion,
  type ApiSearchSuggestQuery,
} from "../..";

describe("search suggest contract", () => {
  it("types the query and a suggestion", () => {
    expectTypeOf<ApiSearchSuggestQuery>().toEqualTypeOf<{
      scope: SearchScope;
      q: string;
      limit?: number;
      language?: Lang;
    }>();
    expectTypeOf<ApiSearchSuggestion>().toEqualTypeOf<{
      category: SearchSuggestionCategory;
      label: string;
      id?: number;
      filterKey?: string;
      filterValue?: string;
    }>();
    expect(Endpoint.SEARCH_SUGGEST).toBe("/search/suggest");
  });

  it("has filter keys for skill, activity and type suggestions", () => {
    expect(QueryParamsKeys.SKILL).toBe("skill");
    expect(QueryParamsKeys.ACTIVITY).toBe("activity");
    expect(QueryParamsKeys.TYPE).toBe("type");
  });
});
