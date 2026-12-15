import { Id, Lang, VoidableProps, VoidableUndefined } from "..";
import { ApiOpportunityAccompanyingDetails } from "./accompanying";
import { AgentType } from "./agent";
import { ApiComment } from "./comment";
import { ApiCommuteRange } from "./commute";
import { OptionById, OptionId } from "./common";
import { ApiLanguage } from "./language";
import { OptionItem } from "./option";
import { PreferredCommunicationType } from "./person";
import { ProfileVolunteeringType } from "./profile";
import { ApiAvailability } from "./time";
import { VolunteerStateTypeType } from "./volunteer";

export const { REGULAR_ACCOMPANYING, ...OpportunityType } =
  ProfileVolunteeringType;
export type OpportunityType = Exclude<
  ProfileVolunteeringType,
  ProfileVolunteeringType.REGULAR_ACCOMPANYING
>;

export enum OpportunityLegacyType {
  VOLUNTEERING = "volunteering",
  ACCOMPANYING = "accompanying",
}

export enum TranslatedIntoType {
  DEUTSCHE = "deutsche",
  ENGLISH_OK = "englishOk",
  NO_TRANSLATION = "noTranslation",
}

export enum OpportunityStatusType {
  NEW = "opp-new",
  SEARCHING = "opp-searching",
  ACTIVE = "opp-active",
  INACTIVE = "opp-inactive",
  PAST = "opp-past",
}

export enum OpportunityMatchStatusType {
  PENDING_MATCH = "opp-vol-pending-match",
  NO_MATCHES = "opp-vol-no-matches",
  MATCHED = "opp-vol-matched",
  NEEDS_REMATCH = "opp-vol-needs-rematch",
  UNMATCHED = "opp-vol-unmatched",
  PAST = "opp-vol-past",
}

export enum OpportunitySortField {
  CREATED_AT = "created-at",
  START_DATE = "start-date",
}

export enum OpportunityMatchStatus {
  NO_MATCHES = "vol-no-matches",
  PENDING_MATCH = "vol-pending-match",
  MATCHED = "vol-matched",
  PAST = "vol-past",
}

export enum OpportunityVolunteerStatusType {
  PENDING = "opp-pending",
  MATCHED = "opp-matched",
  ACTIVE = "opp-active",
  PAST = "opp-past",
}

export interface OpportunityFormData {
  title: string;
  rac_email: string;
  rac_full_name: string;
  rac_phone: string;
  rac_address: string;
  rac_plz: string;
  opportunity_type: OpportunityType;
  accomp_address: string;
  accomp_postcode: string;
  accomp_datetime?: string;
  accomp_name?: string;
  accomp_phone?: string;
  accomp_information?: string;
  accomp_translation?: TranslatedIntoType;
  berlin_locations?: OptionId[];
  languages: OptionId[];
  activities: OptionId[];
  skills: OptionId[];
  timeslots?: [number, OptionId][];
  volunteers_number: number;
  vo_information?: string;
  category: string;
  category_id: OptionId;
  last_edited_time_notion?: string;
}

export interface OpportunityLegacyFormDataProps {
  title: string;
  rac_email?: string;
  rac_full_name?: string;
  rac_phone?: string;
  rac_address?: string;
  rac_plz?: string;
  agent_id?: number;
  submitted_by_id?: number;
  opportunity_type: OpportunityLegacyType;
  accomp_address?: string;
  accomp_postcode?: string;
  accomp_datetime?: string;
  accomp_name?: string;
  accomp_phone?: string;
  accomp_information?: string;
  accomp_translation?: `${TranslatedIntoType}`;
  berlin_locations?: string[];
  languages: string[];
  activities: string[];
  skills: string[];
  timeslots?: [number, string][];
  onetime_date_time?: string;
  volunteers_number: number;
  vo_information?: string;
  category: string;
  category_id: OptionId;
  last_edited_time_notion?: string;
  language: `${Lang}`;
}
export type OpportunityLegacyFormData =
  VoidableUndefined<OpportunityLegacyFormDataProps>;

export interface OpportunityCreateFormDataProps {
  title: string;
  agent_id?: number;
  submitted_by_id?: number;
  opportunity_type: OpportunityLegacyType;
  accomp_address?: string;
  accomp_postcode?: string;
  accomp_datetime?: string;
  accomp_name?: string;
  accomp_phone?: string;
  accomp_information?: string;
  accomp_translation?: `${TranslatedIntoType}`;
  districtIds?: number[];
  address?: ApiOpportunityAddress;
  languageIds: number[];
  mainLanguageIds?: number[];
  activityIds: number[];
  skillIds: number[];
  timeslots?: [number, string][];
  onetime_date_time?: string;
  volunteers_number: number;
  vo_information?: string;
  category: string;
  category_id: OptionId;
  last_edited_time_notion?: string;
  language: `${Lang}`;
}
export type OpportunityFormDataWithAgentSubmitter = VoidableProps<
  OpportunityCreateFormDataProps,
  "submitted_by_id" | "timeslots"
>;

export interface ApiOpportunityAddress {
  street: string;
  postcode: string;
  city: string;
}

export interface ApiOpportunityAgent {
  id: number;
  type: AgentType;
  name: string;
  address: string;
  district: OptionById;
}

export interface ApiOpportunityContact {
  id: number;
  name: string;
  phone: string;
  email: string;
  waysToContact: PreferredCommunicationType[];
}

export interface ApiOpportunityGetList {
  id: Id;
  title: string;
  category: OptionById;
  district: OptionById;
  volunteerType: VolunteerStateTypeType;
  statusOpportunity: OpportunityStatusType;
  statusMatch: OpportunityMatchStatusType;
  noMatchFound?: boolean;
  numberOfVolunteers: number;
  createdAt: Date;
  activities: OptionById[];
  languages: ApiLanguage[];
  availability: ApiAvailability[];
  location: OptionById[];
  accompanyingDetails: ApiOpportunityAccompanyingDetails;
  agentTitle: string;
  agentId: number | null;
  appointmentDate: string | null;
  appointmentTime: string | null;
  volunteerNames?: string[];
  lat: number | null;
  lon: number | null;
  postcode: string | null;
  originalLanguage?: Lang;
}

export interface ApiOpportunityGet extends ApiOpportunityGetList {
  description: string;
  skills: OptionById[];
  comments: ApiComment[];
  contact: ApiOpportunityContact;
  agent: ApiOpportunityAgent;
  event?: {
    date: string;
    time: string;
  };
  myMatchStatus?: OpportunityVolunteerStatusType | null;
  address?: ApiOpportunityAddress | null;
}

export type ApiOpportunityLean = Omit<ApiOpportunityGet, "comments">;

export type ApiOpportunityPatch = VoidableProps<{
  title: string;
  statusOpportunity: OpportunityStatusType;
  numberVolunteers: number;
  description: string;
  volunteerType: VolunteerStateTypeType;
  languagesMain: OptionItem[];
  languagesResidents: OptionItem[];
  activities: OptionItem[];
  skills: OptionItem[];
  schedule: ApiAvailability[];
  opportunity_type: OpportunityType;
  event: {
    date: string;
    time: string;
  };
  contact: {
    id: number;
  };
  agent: {
    id?: number;
    name?: string;
  };
  accompanyingDetails: ApiOpportunityAccompanyingDetails;
  address: ApiOpportunityAddress;
}> & {
  originalLanguage?: Lang;
};

export interface OpportunityVolunteer {
  id: number;
  status: OpportunityVolunteerStatusType;
  opportunityId: number;
  volunteerId: number;
  updatedAt: Date;
}

export interface ApiOpportunityVolunteerGet extends OpportunityVolunteer {
  title: string;
  commute?: ApiCommuteRange | null;
}

export const EMAIL_NOTE_MAX_LENGTH = 1000;

export const OPPORTUNITY_TITLE_MAX_LENGTH = 150;
export const OPPORTUNITY_DESCRIPTION_MAX_LENGTH = 500;

export interface ApiOpportunityVolunteerPost {
  opportunityId: number;
  volunteerId: number;
  status: OpportunityVolunteerStatusType;
  /** Suggestion: to the volunteer. Introduction: to the volunteer and the NGO contact. Accompanying match: to the agent only. */
  emailNote?: string;
}

export interface ApiOpportunityVolunteerPatch {
  status: OpportunityVolunteerStatusType;
  /** Suggestion: to the volunteer. Introduction: to the volunteer and the NGO contact. Accompanying match: to the agent only. */
  emailNote?: string;
}

export interface ApiAgentOpportunityVolunteer {
  id: number;
  volunteerId: number;
  status: OpportunityVolunteerStatusType;
  name?: string;
  avatarUrl?: string;
}

export interface ApiAgentOpportunity extends Pick<
  ApiOpportunityGetList,
  | "volunteerType"
  | "languages"
  | "activities"
  | "availability"
  | "location"
  | "district"
> {
  id: Id;
  title: string;
  statusOpportunity: OpportunityStatusType;
  statusMatch: OpportunityMatchStatusType;
  numberOfVolunteers: number;
  createdAt: Date;
  volunteers: ApiAgentOpportunityVolunteer[];
}

export interface ApiOpportunityOtherGetList {
  id: Id;
  title: string;
  district: OptionById | null;
  createdAt: Date;
}

// DELETE /opportunity/:id: "closed" when the opportunity was kept as past
// because volunteers were matched on it (an NGO removing its own opportunity).
export type ApiOpportunityDeleteOutcome = "deleted" | "closed";

export interface ApiOpportunityDeleteResult {
  outcome: ApiOpportunityDeleteOutcome;
  message: string;
}
