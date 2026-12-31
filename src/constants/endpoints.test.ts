import { describe, expect, it } from "vitest";
import { HelpAudience } from "../types/api/help";
import { SitePage } from "../types/api/site-page";
import {
  agentStatisticsExportPath,
  agentStatisticsPath,
  communicationEmailPath,
  Endpoint,
  helpPath,
  matchSchedulePath,
  sitePagePath,
  volunteerEmailPath,
  volunteerLinkedAgentPath,
} from "./endpoints";

describe("volunteerLinkedAgentPath", () => {
  it("builds the volunteer–NGO link path", () => {
    expect(volunteerLinkedAgentPath(3, 7)).toBe("/volunteer/3/linked-agent/7");
  });
});

describe("helpPath", () => {
  it("builds the help path per audience", () => {
    expect(helpPath(HelpAudience.NGO)).toBe("/help/ngo");
    expect(helpPath(HelpAudience.COORDINATOR)).toBe("/help/coordinator");
  });
});

describe("agent statistics paths", () => {
  it("builds the statistics and export paths", () => {
    expect(agentStatisticsPath(5)).toBe("/agent/5/statistics");
    expect(agentStatisticsExportPath(5)).toBe("/agent/5/statistics/export");
  });
});

describe("sitePagePath", () => {
  it("builds the site page path", () => {
    expect(sitePagePath(SitePage.APPRECIATION)).toBe("/site-page/appreciation");
  });
});

describe("Endpoint", () => {
  it("has the volunteer setup link", () => {
    expect(Endpoint.VOLUNTEER_REGISTER_LINK).toBe("/volunteer/register/link");
  });
});

describe("tracker email paths", () => {
  it("builds the send and read paths", () => {
    expect(volunteerEmailPath(4)).toBe("/volunteer/4/email");
    expect(communicationEmailPath(9)).toBe("/communication/9/email");
  });
});

describe("matchSchedulePath", () => {
  it("builds a match's schedule path", () => {
    expect(matchSchedulePath(12)).toBe("/opportunity-volunteer/12/schedule");
  });
});
