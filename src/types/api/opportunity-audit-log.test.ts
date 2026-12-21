import { describe, expectTypeOf, it } from "vitest";
import {
  OpportunityVolunteerStatusType,
  type ApiOpportunityAuditLogGet,
  type ApiOpportunityAuditLogMatch,
} from "../..";

type Volunteer = { volunteerId?: number };
type Match<K> = Extract<ApiOpportunityAuditLogMatch, { kind: K }>;

describe("opportunity audit log contract", () => {
  it("types each structured match kind", () => {
    expectTypeOf<Match<"linked">>().toEqualTypeOf<
      Volunteer & { kind: "linked"; to?: OpportunityVolunteerStatusType }
    >();
    expectTypeOf<Match<"removed">>().toEqualTypeOf<
      Volunteer & { kind: "removed"; from: OpportunityVolunteerStatusType }
    >();
    expectTypeOf<Match<"status-changed">>().toEqualTypeOf<
      Volunteer & {
        kind: "status-changed";
        from?: OpportunityVolunteerStatusType;
        to: OpportunityVolunteerStatusType;
      }
    >();
    expectTypeOf<ApiOpportunityAuditLogMatch["kind"]>().toEqualTypeOf<
      "linked" | "removed" | "status-changed"
    >();
    expectTypeOf<ApiOpportunityAuditLogGet["match"]>().toEqualTypeOf<
      ApiOpportunityAuditLogMatch | undefined
    >();
  });
});
