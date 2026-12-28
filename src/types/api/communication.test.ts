import { describe, expectTypeOf, it } from "vitest";
import type {
  ApiCommunicationEmailGet,
  ApiCommunicationEmailSummary,
  ApiCommunicationGet,
  ApiCommunicationPatch,
  ApiCommunicationPost,
  ApiVolunteerCommunicationPatch,
  ApiVolunteerCommunicationPost,
  ApiVolunteerEmailError,
  ApiVolunteerEmailPost,
  EmailDirection,
  VolunteerEmailErrorCode,
} from "../..";

describe("planned communication contract", () => {
  it("lets a post plan the entry for a date", () => {
    expectTypeOf<ApiCommunicationPost["remindOn"]>().toEqualTypeOf<
      string | undefined
    >();
    expectTypeOf<ApiVolunteerCommunicationPost["remindOn"]>().toEqualTypeOf<
      string | undefined
    >();
  });

  it("lets a patch clear the plan", () => {
    expectTypeOf<ApiCommunicationPatch["remindOn"]>().toEqualTypeOf<
      string | null | undefined
    >();
    expectTypeOf<ApiVolunteerCommunicationPatch["remindOn"]>().toEqualTypeOf<
      string | null | undefined
    >();
  });

  it("returns an open plan as remindOn and a logged contact as null", () => {
    expectTypeOf<ApiCommunicationGet["remindOn"]>().toEqualTypeOf<
      string | null
    >();
  });
});

describe("tracker email contract", () => {
  it("shows an email's subject and direction on its tracker row", () => {
    expectTypeOf<ApiCommunicationGet["email"]>().toEqualTypeOf<
      ApiCommunicationEmailSummary | undefined
    >();
    expectTypeOf<ApiCommunicationEmailSummary>().toEqualTypeOf<{
      subject: string;
      direction: EmailDirection;
    }>();
  });

  it("sends a subject and text, optionally about an opportunity", () => {
    expectTypeOf<ApiVolunteerEmailPost>().toEqualTypeOf<{
      subject: string;
      text: string;
      opportunityId?: number;
    }>();
  });

  it("names the send errors", () => {
    expectTypeOf<VolunteerEmailErrorCode>().toEqualTypeOf<
      "not_configured" | "blank_subject" | "blank_text" | "no_email_address"
    >();
    expectTypeOf<
      ApiVolunteerEmailError["code"]
    >().toEqualTypeOf<VolunteerEmailErrorCode>();
  });

  it("returns one email's text with its direction", () => {
    expectTypeOf<
      ApiCommunicationEmailGet["direction"]
    >().toEqualTypeOf<EmailDirection>();
    expectTypeOf<EmailDirection>().toEqualTypeOf<"sent" | "received">();
    expectTypeOf<ApiCommunicationEmailGet["to"]>().toEqualTypeOf<string[]>();
    expectTypeOf<ApiCommunicationEmailGet["cc"]>().toEqualTypeOf<string[]>();
  });
});

describe("email note contract", () => {
  it("returns the coordinator's email note on its tracker row", () => {
    expectTypeOf<ApiCommunicationGet["note"]>().toEqualTypeOf<
      string | undefined
    >();
  });
});
