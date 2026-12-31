import { describe, expect, expectTypeOf, it } from "vitest";
import type {
  ApiActivityLogEntry,
  ApiActivityLogPatch,
  ApiMatchScheduleGet,
  ApiMatchSchedulePatch,
  ApiMatchScheduleSlot,
  OpportunityVolunteer,
} from "../..";
import {
  ActivityLogSource,
  CommunicationType,
  HOURS_MILESTONES,
  VolunteerStateAppreciationType,
} from "../..";

describe("match lifecycle dates", () => {
  it("are on every match and empty until set", () => {
    expectTypeOf<
      OpportunityVolunteer["matchedAt"]
    >().toEqualTypeOf<Date | null>();
    expectTypeOf<OpportunityVolunteer["startedOn"]>().toEqualTypeOf<
      string | null
    >();
    expectTypeOf<OpportunityVolunteer["endedOn"]>().toEqualTypeOf<
      string | null
    >();
  });
});

describe("match schedule contract", () => {
  it("returns the dates and weekly slots", () => {
    expectTypeOf<ApiMatchScheduleGet["slots"]>().toEqualTypeOf<
      ApiMatchScheduleSlot[]
    >();
    expectTypeOf<ApiMatchScheduleSlot>().toEqualTypeOf<{
      rrule: string;
      start: string;
      end: string;
    }>();
  });

  it("lets a patch clear the dates and replace the slots", () => {
    expectTypeOf<ApiMatchSchedulePatch["startedOn"]>().toEqualTypeOf<
      string | null | undefined
    >();
    expectTypeOf<ApiMatchSchedulePatch["endedOn"]>().toEqualTypeOf<
      string | null | undefined
    >();
    expectTypeOf<ApiMatchSchedulePatch["slots"]>().toEqualTypeOf<
      ApiMatchScheduleSlot[] | undefined
    >();
  });
});

describe("counted hours on the activity log", () => {
  it("tells schedule rows from manual ones and marks skipped rows", () => {
    expectTypeOf<
      ApiActivityLogEntry["source"]
    >().toEqualTypeOf<ActivityLogSource>();
    expectTypeOf<
      ApiActivityLogEntry["skippedAt"]
    >().toEqualTypeOf<Date | null>();
    expectTypeOf<ApiActivityLogEntry["createdByUserId"]>().toEqualTypeOf<
      number | null
    >();
    expectTypeOf<ApiActivityLogEntry["updatedByUserId"]>().toEqualTypeOf<
      number | null
    >();
    expect(Object.values(ActivityLogSource)).toEqual(["schedule", "manual"]);
  });

  it("lets a patch either edit an entry or skip it, not both", () => {
    expectTypeOf<{ skipped: true }>().toExtend<ApiActivityLogPatch>();
    expectTypeOf<{ hours: 3 }>().toExtend<ApiActivityLogPatch>();
    expectTypeOf<{}>().not.toExtend<ApiActivityLogPatch>();
    expectTypeOf<{
      skipped: true;
      hours: 3;
    }>().not.toExtend<ApiActivityLogPatch>();
  });
});

describe("recognition milestones", () => {
  it("map 80 h and 200 h to the appreciation titles", () => {
    expect(HOURS_MILESTONES).toEqual([
      { hours: 80, title: VolunteerStateAppreciationType.CITY_CERTIFICATE },
      { hours: 200, title: VolunteerStateAppreciationType.BENEFIT_CARD },
    ]);
  });
});

describe("check-in communication types", () => {
  it("cover 1, 3 and 6 months", () => {
    expect([
      CommunicationType.CHECK_IN_1M,
      CommunicationType.CHECK_IN_3M,
      CommunicationType.CHECK_IN_6M,
    ]).toEqual(["check-in-1m", "check-in-3m", "check-in-6m"]);
  });
});
