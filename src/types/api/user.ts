import { AgentRoleType } from "./agent";
import { Lang } from "../core";
import { VoidableProps } from "../utils";

export enum UserRole {
  USER = "user",
  COORDINATOR = "coordinator",
  AGENT = "agent",
  VOLUNTEER = "volunteer",
  ADMIN = "admin",
}

export interface ApiUserPost {
  email: string;
  password: string;
  role: UserRole;
  language?: Lang;
  person: {
    id?: number;
    firstName?: string;
    middleName?: string;
    lastName?: string;
  };
  /** Volunteer sign-up through an NGO's registration link: the signed token from that link; the volunteer is created owned by the NGO. */
  ngoToken?: string;
}

export type AdminManageableRole =
  | UserRole.COORDINATOR
  | UserRole.AGENT
  | UserRole.ADMIN;

export type AdminAssignableRole = UserRole.COORDINATOR | UserRole.ADMIN;

export interface ApiAdminUserRolePatch {
  role: AdminAssignableRole;
}

export type ApiAdminUserActionResponse = ApiUserGet;

export type AdminUserActionErrorCode =
  | "self"
  | "last_admin"
  | "not_manageable"
  | "role_not_assignable"
  | "erased"
  | "not_deactivated"
  | "not_verified"
  | "deactivated";

export interface ApiAdminUserActionError {
  message: string;
  code: AdminUserActionErrorCode;
}

export interface ApiAuthRefreshPost {
  refresh?: string;
}

export interface ApiAuthRefreshResponse {
  access: string;
  refresh: string;
}

export interface ApiAgentMembershipSummary {
  agentId: number;
  agentTitle: string;
}

export interface ApiOrganizationMembershipSummary {
  organizationId: number;
  organizationTitle: string;
  role: AgentRoleType;
}

export interface ApiGroupMembershipSummary {
  groupId: number;
  groupTitle: string;
  isManager: boolean;
  agentIds: number[];
}

export interface ApiReadableAgent {
  id: number;
  title: string;
}

interface UserGet {
  id: number;
  personId: number;
  email: string;
  isActive: boolean;
  role: UserRole;
  firstName: string;
  fullName: string;
  avatarUrl: string;
  isoCode: string;
  timezone: string;
  agentId?: number;
  agentMemberships?: ApiAgentMembershipSummary[];
  organizationMemberships?: ApiOrganizationMembershipSummary[];
  groupMemberships?: ApiGroupMembershipSummary[];
  readableAgents?: ApiReadableAgent[];
  volunteerId?: number;
  deactivatedAt?: Date | null;
}

export type ApiUserGet = VoidableProps<UserGet, "avatarUrl" | "personId">;

/** A user as non-staff see it (GET /user, GET /user/contact): no contact or account details. */
export type ApiUserPublic = Pick<
  ApiUserGet,
  | "id"
  | "personId"
  | "role"
  | "isActive"
  | "firstName"
  | "fullName"
  | "avatarUrl"
>;

export interface ApiUserPostReply {
  id: number;
  isActive: boolean;
}

export interface ApiUserVerifyEmail {
  message: string;
  verified: boolean;
  hasVolunteerProfile?: boolean;
  hasAgentMembership?: boolean;
  // set when verification linked a pre-existing Person: the registration
  // password is discarded and the user must set one via the reset-password page
  setPassword?: boolean;
  resetToken?: string;
}

export interface ApiCoordinatorInvitePost {
  email: string;
  person: {
    firstName: string;
    middleName?: string;
    lastName: string;
  };
}

export interface ApiSignedLinkResponse {
  token: string;
  link: string;
  expiresAt: string;
}

export type ApiCoordinatorInviteResponse = ApiSignedLinkResponse;

/** POST /agent/:id/registration-link (admin): a signed volunteer registration link for that NGO, valid 90 days. */
export type ApiAgentRegistrationLinkResponse = ApiSignedLinkResponse;

export interface ApiCoordinatorRegisterWithInvite {
  password: string;
}
