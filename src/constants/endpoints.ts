import { HelpAudience } from "../types/api/help";
import { SitePage } from "../types/api/site-page";

export enum Endpoint {
  OPPORTUNITY = "/opportunity",
  OPPORTUNITY_OTHER = "/opportunity/other",
  EVENT = "/event",
  TESTIMONIAL = "/testimonial",
  VOLUNTEER = "/volunteer",
  OPTION = "/option",
  AGENT = "/agent",
  AGENT_TAG_CANDIDATES = "/agent/tag-candidates",
  REGISTER = "/register",
  VOLUNTEER_REGISTER_LINK = "/volunteer/register/link",
  STATISTICS = "/statistics",
  SEARCH_SUGGEST = "/search/suggest",
  ADMIN_EMAIL_TEMPLATE = "/admin/email-template",
  GROUP = "/group",
  HELP = "/help",
  SITE_PAGE = "/site-page",
  COMMUNICATION = "/communication",
  OPPORTUNITY_VOLUNTEER = "/opportunity-volunteer",
}

export const agentVolunteerExportPath = (agentId: number) =>
  `${Endpoint.AGENT}/${agentId}/volunteer/export`;

export const agentOpportunityExportPath = (agentId: number) =>
  `${Endpoint.AGENT}/${agentId}/opportunity/export`;

export const agentStatisticsPath = (agentId: number) =>
  `${Endpoint.AGENT}/${agentId}/statistics`;

export const agentStatisticsExportPath = (agentId: number) =>
  `${agentStatisticsPath(agentId)}/export`;

export const volunteerLinkedAgentPath = (
  volunteerId: number,
  agentId: number,
) => `${Endpoint.VOLUNTEER}/${volunteerId}/linked-agent/${agentId}`;

export const helpPath = (audience: HelpAudience) =>
  `${Endpoint.HELP}/${audience}`;

export const sitePagePath = (page: SitePage) => `${Endpoint.SITE_PAGE}/${page}`;

export const volunteerEmailPath = (volunteerId: number) =>
  `${Endpoint.VOLUNTEER}/${volunteerId}/email`;

export const communicationEmailPath = (communicationId: number) =>
  `${Endpoint.COMMUNICATION}/${communicationId}/email`;

export const matchSchedulePath = (matchId: number) =>
  `${Endpoint.OPPORTUNITY_VOLUNTEER}/${matchId}/schedule`;
