import { describe, expectTypeOf, it } from "vitest";
import {
  OpportunityVolunteerStatusType,
  type ApiVolunteerAuditLogGet,
  type ApiVolunteerAuditLogMatch,
} from "../..";

describe("volunteer audit log contract", () => {
  it("types the structured match fields", () => {
    expectTypeOf<ApiVolunteerAuditLogMatch>().toEqualTypeOf<{
      opportunityId: number;
      opportunityTitle?: string;
      from?: OpportunityVolunteerStatusType;
      to?: OpportunityVolunteerStatusType;
      imported: boolean;
    }>();
    expectTypeOf<ApiVolunteerAuditLogGet["match"]>().toEqualTypeOf<
      ApiVolunteerAuditLogMatch | undefined
    >();
  });
});
