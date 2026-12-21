import { EntityTableName } from "../core";
import {
  ApiVolunteerAuditLogMatch,
  VolunteerAuditLogType,
} from "./volunteer-audit-log";

export enum MyActivityKind {
  COMMENT = "comment",
  CHANGE = "change",
}

export type MyActivityEntityType =
  | EntityTableName.AGENT
  | EntityTableName.OPPORTUNITY
  | EntityTableName.VOLUNTEER;

export interface ApiMyActivityItem {
  id: string;
  kind: MyActivityKind;
  occurredAt: Date;
  entityType: MyActivityEntityType;
  entityId: number;
  entityTitle: string;
  text: string;
  changeType?: VolunteerAuditLogType;
  match?: ApiVolunteerAuditLogMatch;
}

export interface ApiMyActivityQuery {
  limit?: number;
}
