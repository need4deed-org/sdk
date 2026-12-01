import { describe, expect, expectTypeOf, it } from "vitest";
import { Lang, OpportunityStatusType } from "../..";
import {
  AGENT_STATISTICS_CSV_COLUMNS,
  AGENT_STATISTICS_CSV_HEADERS,
  AgentStatisticsCsvColumn,
  ApiAgentStatisticsCounts,
  ApiAgentStatisticsGet,
  ApiAgentStatisticsMonth,
} from "./agent-statistics";

describe("agent statistics contract", () => {
  it("has the same numbers per month and in totals", () => {
    expectTypeOf<
      Omit<ApiAgentStatisticsMonth, "month">
    >().toEqualTypeOf<ApiAgentStatisticsCounts>();
    expectTypeOf<
      ApiAgentStatisticsGet["totals"]
    >().toEqualTypeOf<ApiAgentStatisticsCounts>();
  });

  it("counts current opportunities for every status", () => {
    expectTypeOf<
      ApiAgentStatisticsGet["current"]["opportunitiesByStatus"]
    >().toEqualTypeOf<Record<OpportunityStatusType, number>>();
  });

  it("exports the month and every monthly number as CSV columns", () => {
    expectTypeOf<AgentStatisticsCsvColumn>().toEqualTypeOf<
      keyof ApiAgentStatisticsMonth
    >();
    expect(new Set(AGENT_STATISTICS_CSV_COLUMNS).size).toBe(
      AGENT_STATISTICS_CSV_COLUMNS.length,
    );
  });

  it("has a header per column in each language", () => {
    for (const lang of Object.values(Lang)) {
      expect(Object.keys(AGENT_STATISTICS_CSV_HEADERS[lang]).sort()).toEqual(
        [...AGENT_STATISTICS_CSV_COLUMNS].sort(),
      );
    }
  });
});
