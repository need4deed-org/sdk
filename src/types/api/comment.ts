import { EntityTableName } from "../core";

export interface ApiCommentTaggedPerson {
  id: number;
  readAt: Date | null;
}

export interface ApiComment {
  id: number;
  content: string;
  entityId?: number;
  entityType?: string;
  authorName: string;
  timestamp: Date;
  taggedPersons: ApiCommentTaggedPerson[];
}

export interface ApiCommentPost {
  text: string;
  entityType:
    | EntityTableName.VOLUNTEER
    | EntityTableName.OPPORTUNITY
    | EntityTableName.AGENT;
  entityId: number;
  taggedPersonIds?: number[];
}

export interface ApiCommentPatch {
  text?: string;
  taggedPersonIds?: number[];
}
