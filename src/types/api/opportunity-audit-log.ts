import { OpportunityVolunteerStatusType } from "./opportunity";

export enum OpportunityAuditLogType {
  STATUS_CHANGED = "status-changed",
  DETAILS_CHANGED = "details-changed",
  CONTACT_CHANGED = "contact-changed",
  NGO_CHANGED = "ngo-changed",
  MATCH_CHANGED = "match-changed",
}

export type ApiOpportunityAuditLogMatch = { volunteerId?: number } & (
  | { kind: "linked"; to?: OpportunityVolunteerStatusType }
  | { kind: "removed"; from: OpportunityVolunteerStatusType }
  | {
      kind: "status-changed";
      from?: OpportunityVolunteerStatusType;
      to: OpportunityVolunteerStatusType;
    }
);

export interface ApiOpportunityAuditLogGet {
  id: number;
  opportunityId: number;
  type: OpportunityAuditLogType;
  detail: string;
  actorUserId: number | null;
  occurredAt: Date;
  match?: ApiOpportunityAuditLogMatch;
}
