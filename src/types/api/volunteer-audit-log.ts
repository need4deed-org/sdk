import { OpportunityVolunteerStatusType } from "./opportunity";

export enum VolunteerAuditLogType {
  CONTACT_DETAILS_CHANGED = "contact_details_changed",
  AVAILABILITY_CHANGED = "availability_changed",
  OPPORTUNITY_STATUS_CHANGED = "opportunity_status_changed",
  OWNER_CHANGED = "owner_changed",
  AGENT_LINKED = "agent_linked",
  AGENT_UNLINKED = "agent_unlinked",
}

interface ApiVolunteerAuditLogMatchBase {
  opportunityId?: number;
  opportunityTitle?: string;
}

export type ApiVolunteerAuditLogMatch = ApiVolunteerAuditLogMatchBase &
  (
    | { kind: "linked"; to?: OpportunityVolunteerStatusType; imported: boolean }
    | { kind: "removed"; from: OpportunityVolunteerStatusType }
    | {
        kind: "status-changed";
        from?: OpportunityVolunteerStatusType;
        to: OpportunityVolunteerStatusType;
      }
  );

export interface ApiVolunteerAuditLogGet {
  id: number;
  volunteerId: number;
  type: VolunteerAuditLogType;
  detail: string;
  actorUserId: number | null;
  occurredAt: Date;
  match?: ApiVolunteerAuditLogMatch;
}
