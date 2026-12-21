import { describe, expect, it } from "vitest";
import { Endpoint } from "..";

describe("endpoints", () => {
  it("has the volunteer setup link", () => {
    expect(Endpoint.VOLUNTEER_REGISTER_LINK).toBe("/volunteer/register/link");
  });
});
