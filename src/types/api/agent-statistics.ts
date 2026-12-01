import { Lang } from "../core";
import { OpportunityStatusType } from "./opportunity";

// NGO-facing statistics for `/agent/:id/statistics`. Scope: `:id` plus the
// other NGOs of its Träger the caller is a member of, like the CSV exports.
// Months are Europe/Berlin calendar months, like the admin statistics.

export interface ApiAgentStatisticsQuery {
  // `YYYY-MM-DD`, `from` inclusive, `to` exclusive.
  from?: string;
  to?: string;
  // Narrows the scope to these projects; ids outside it are ignored.
  agentId?: number | number[];
  // CSV header language for the export.
  language?: Lang;
}

export interface ApiAgentStatisticsCounts {
  newOpportunities: number;
  // Dated by when the match was confirmed (be#1403).
  newMatches: number;
  // From the activity log.
  hoursLogged: number;
  // Distinct volunteers who logged hours.
  volunteersWithHours: number;
  // Volunteers the NGO owns, created in the month.
  newOwnVolunteers: number;
}

export interface ApiAgentStatisticsMonth extends ApiAgentStatisticsCounts {
  // `YYYY-MM`.
  month: string;
}

export interface ApiAgentStatisticsCurrent {
  opportunitiesByStatus: Record<OpportunityStatusType, number>;
  // Volunteers with an active match on the NGO's opportunities.
  activeVolunteers: number;
  // Volunteers the NGO owns.
  ownVolunteers: number;
}

export interface ApiAgentStatisticsGet {
  agentIds: number[];
  // The range used, after defaults: `from` inclusive, `to` exclusive.
  from: string;
  to: string;
  months: ApiAgentStatisticsMonth[];
  // Over the whole range; `volunteersWithHours` counts each volunteer once, so
  // it can be less than the sum of the months.
  totals: ApiAgentStatisticsCounts;
  // As of now: opportunity status has no history, so it isn't per month.
  current: ApiAgentStatisticsCurrent;
}

export const AGENT_STATISTICS_CSV_COLUMNS = [
  "month",
  "newOpportunities",
  "newMatches",
  "hoursLogged",
  "volunteersWithHours",
  "newOwnVolunteers",
] as const satisfies readonly (keyof ApiAgentStatisticsMonth)[];

export type AgentStatisticsCsvColumn =
  (typeof AGENT_STATISTICS_CSV_COLUMNS)[number];

export const AGENT_STATISTICS_CSV_HEADERS: Record<
  Lang,
  Record<AgentStatisticsCsvColumn, string>
> = {
  [Lang.EN]: {
    month: "Month",
    newOpportunities: "New opportunities",
    newMatches: "New matches",
    hoursLogged: "Hours logged",
    volunteersWithHours: "Volunteers with hours",
    newOwnVolunteers: "New own volunteers",
  },
  [Lang.DE]: {
    month: "Monat",
    newOpportunities: "Neue Einsätze",
    newMatches: "Neue Vermittlungen",
    hoursLogged: "Geleistete Stunden",
    volunteersWithHours: "Freiwillige mit Stunden",
    newOwnVolunteers: "Neue eigene Freiwillige",
  },
};

// `month` cell of the last row, which holds `totals`.
export const AGENT_STATISTICS_CSV_TOTAL_LABEL: Record<Lang, string> = {
  [Lang.EN]: "Total",
  [Lang.DE]: "Gesamt",
};
