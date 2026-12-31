import { VoidableProps } from "../utils";
import { BerlinDate } from "./common";

export enum ContactType {
  CALL = "called",
  TRIED_CALL = "tried-to-call",
  TEXT_EMAIL = "texted-or-emailed",
  OTHER = "other",
}

export enum ContactMethodType {
  EMAIL = "email",
  PHONE = "phone-number",
  TELEGRAM = "telegram",
  WHATSAPP = "whatsapp",
  SIGNAL = "signal",
  SMS = "sms",
  VOICENOTE = "voicenote",
  VIDEO_CALL = "video-call",
}

export enum CommunicationType {
  BRIEF = "briefed",
  FIRST_INQUIRY = "first-inquiry-sent",
  OPPORTUNITY_LIST = "opportunity-list-sent",
  STATUS_UPDATE = "status-update",
  POST_FOLLOWUP = "post-match-followup",
  ACCOMPANYING_MATCHED = "accompanying-matched",
  MATCHED = "matched",
  OPPORTUNITY_CONFIRMATION = "opportunity-confirmation",
  ACCOMPANYING_NOT_FOUND = "accompanying-not-found",
  OPPORTUNITY_UPDATED = "opportunity-updated",
  CGC_APPLICATION_EMAIL = "cgc-application-email",
  CHECK_IN_1M = "check-in-1m",
  CHECK_IN_3M = "check-in-3m",
  CHECK_IN_6M = "check-in-6m",
}

export interface ApiCommunicationPost {
  contactType: ContactType;
  contactMethod: ContactMethodType;
  communicationType?: CommunicationType;
  date: Date;
  remindOn?: BerlinDate;
}

export type ApiCommunicationPatch = Partial<
  VoidableProps<ApiCommunicationPost, "communicationType" | "remindOn">
>;

export interface ApiCommunicationGet extends Omit<
  ApiCommunicationPost,
  "remindOn"
> {
  id: number;
  volunteerId?: number;
  agentId?: number;
  opportunityId?: number;
  userId: number;
  remindOn: BerlinDate | null;
  email?: ApiCommunicationEmailSummary;
  note?: string;
}

export interface ApiVolunteerCommunicationPost extends ApiCommunicationPost {}
export type ApiVolunteerCommunicationPatch = ApiCommunicationPatch;

export interface ApiVolunteerEmailPost {
  subject: string;
  text: string;
  opportunityId?: number;
}

export type VolunteerEmailErrorCode =
  | "not_configured"
  | "blank_subject"
  | "blank_text"
  | "no_email_address";

export interface ApiVolunteerEmailError {
  message: string;
  code: VolunteerEmailErrorCode;
}

export type EmailDirection = "sent" | "received";

export interface ApiCommunicationEmailSummary {
  subject: string;
  direction: EmailDirection;
}

export interface ApiCommunicationEmailGet extends ApiCommunicationEmailSummary {
  communicationId: number;
  text: string;
  from: string;
  to: string[];
  cc: string[];
  date: Date;
  mailbox: string;
}
