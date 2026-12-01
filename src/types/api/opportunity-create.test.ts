import { describe, expectTypeOf, it } from "vitest";
import type {
  ApiOpportunityAddress,
  OpportunityFormDataWithAgentSubmitter,
  OpportunityLegacyFormData,
} from "../..";

type Body = OpportunityFormDataWithAgentSubmitter;

describe("POST /opportunity body allows null only where be accepts it", () => {
  it("submitted_by_id and timeslots are nullable", () => {
    expectTypeOf<Body["submitted_by_id"]>().toEqualTypeOf<
      number | null | undefined
    >();
    expectTypeOf<Body["timeslots"]>().toEqualTypeOf<
      [number, string][] | null | undefined
    >();
  });

  it("other optional fields can be omitted but not null", () => {
    expectTypeOf<Body["agent_id"]>().toEqualTypeOf<number | undefined>();
    expectTypeOf<Body["vo_information"]>().toEqualTypeOf<
      string | undefined
    >();
    expectTypeOf<Body["onetime_date_time"]>().toEqualTypeOf<
      string | undefined
    >();
    expectTypeOf<Body["accomp_address"]>().toEqualTypeOf<
      string | undefined
    >();
    expectTypeOf<Body["districtIds"]>().toEqualTypeOf<number[] | undefined>();
    expectTypeOf<Body["address"]>().toEqualTypeOf<
      ApiOpportunityAddress | undefined
    >();
  });

  it("required fields stay required", () => {
    expectTypeOf<Body["title"]>().toEqualTypeOf<string>();
    expectTypeOf<Body["languageIds"]>().toEqualTypeOf<number[]>();
  });
});

describe("legacy body still accepts null on optional fields", () => {
  it("vo_information", () => {
    expectTypeOf<OpportunityLegacyFormData["vo_information"]>().toEqualTypeOf<
      string | null | undefined
    >();
  });
});
