import { describe, expectTypeOf, it } from "vitest";
import {
  OpportunityVolunteerStatusType,
  type ApiMyActivityItem,
  type ApiVolunteerAuditLogGet,
  type ApiVolunteerAuditLogMatch,
} from "../..";

type Base = { opportunityId?: number; opportunityTitle?: string };
type Match<K> = Extract<ApiVolunteerAuditLogMatch, { kind: K }>;

describe("volunteer audit log contract", () => {
  it("types each structured match kind", () => {
    expectTypeOf<Match<"linked">>().toEqualTypeOf<
      Base & {
        kind: "linked";
        to?: OpportunityVolunteerStatusType;
        imported: boolean;
      }
    >();
    expectTypeOf<Match<"removed">>().toEqualTypeOf<
      Base & { kind: "removed"; from: OpportunityVolunteerStatusType }
    >();
    expectTypeOf<Match<"status-changed">>().toEqualTypeOf<
      Base & {
        kind: "status-changed";
        from?: OpportunityVolunteerStatusType;
        to: OpportunityVolunteerStatusType;
      }
    >();
    expectTypeOf<ApiVolunteerAuditLogMatch["kind"]>().toEqualTypeOf<
      "linked" | "removed" | "status-changed"
    >();
    expectTypeOf<ApiVolunteerAuditLogGet["match"]>().toEqualTypeOf<
      ApiVolunteerAuditLogMatch | undefined
    >();
    expectTypeOf<ApiMyActivityItem["match"]>().toEqualTypeOf<
      ApiVolunteerAuditLogMatch | undefined
    >();
  });

  it("narrows on kind", () => {
    const describeMatch = (match: ApiVolunteerAuditLogMatch) => {
      switch (match.kind) {
        case "linked":
          return match.imported;
        case "removed":
          return match.from;
        case "status-changed":
          return match.to;
      }
    };
    expectTypeOf(describeMatch).returns.toEqualTypeOf<
      boolean | OpportunityVolunteerStatusType
    >();
  });
});
