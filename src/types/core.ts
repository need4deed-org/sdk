export enum Lang {
  EN = "en",
  DE = "de",
}

export enum LangProficiency {
  INTERMEDIATE = "intermediate",
  FLUENT = "fluent",
  NATIVE = "native",
  ADVANCED = "advanced",
  BEGINNER = "beginner",
}

export enum LangPurpose {
  GENERAL = "general",
  TRANSLATION = "translation",
  RECIPIENT = "recipient",
}

export enum HttpMethod {
  GET = "GET",
  HEAD = "HEAD",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  TRACE = "TRACE",
  OPTIONS = "OPTIONS",
  CONNECT = "CONNECT",
  PATCH = "PATCH",
}

export enum DocumentStatusType {
  UNDEFINED = "undefined",
  YES = "yes",
  NO = "no",
  ASKED_TO_APPLY = "asked_to_apply",
  APPLIED_SELF = "applied_self",
  APPLIED_N4D = "applied_n4d",
}

export enum TimedTextType {
  CREATE = "create",
  UPDATE = "update",
  REMOVE = "remove",
  COMMENT = "comment",
  STATUS = "status",
  MATCHING = "matching",
}

export type Id = string | number;

export enum SortOrder {
  NewToOld = "new-old",
  OldToNew = "old-new",
}

export type SomeType = "some" | "type";

export enum QueryParams {
  Language = "language",
  Search = "search",
}

export enum EntityTableName {
  NONE = "none",
  ACTIVITY = "activity",
  AGENT = "agent",
  AGENT_TYPE = "agent_type",
  CATEGORY = "category",
  COMMENT = "comment",
  DISTRICT = "district",
  LANGUAGE = "language",
  LEAD = "lead_from",
  OPPORTUNITY = "opportunity",
  ORGANIZATION = "organization",
  SERVICE = "service",
  SKILL = "skill",
  VOLUNTEER = "volunteer",
}

export enum QueryParamsKeys {
  ACCOMPANYING = "accompanying",
  ACTIVITY = "activity",
  AGENT = "agent",
  AVAILABILITY = "availability",
  COMMUTE_OPPORTUNITY_ID = "commute-opportunity-id",
  COMMUTE_POSTCODE = "commute-postcode",
  COMMUTE_VOLUNTEER_ID = "commute-volunteer-id",
  DISTRICT = "district",
  ENGAGEMENT = "engagement",
  GERMAN = "german",
  LANGUAGE = "language",
  LANGUAGE_MATCH = "language-match",
  LANGUAGES = "languages",
  LIMIT = "limit",
  MAX_COMMUTE_MINUTES = "max-commute-minutes",
  ORDER = "order",
  OWNER_AGENT = "ownerAgent",
  PAGE = "page",
  SEARCH = "search",
  SKILL = "skill",
  TYPE = "type",
}
