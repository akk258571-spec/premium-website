import { describe, expect, it } from "vitest";
import { getTrustedClientIp } from "./client-ip";

describe("getTrustedClientIp", () => {
  it("uses Netlify's platform-provided client IP", () => {
    const headers = new Headers({
      "x-nf-client-connection-ip": "203.0.113.24",
      "x-forwarded-for": "198.51.100.10, 203.0.113.24",
    });

    expect(getTrustedClientIp(headers)).toBe("203.0.113.24");
  });

  it("does not trust a client-supplied X-Forwarded-For value", () => {
    const headers = new Headers({
      "x-forwarded-for": "198.51.100.10",
    });

    expect(getTrustedClientIp(headers)).toBe("unknown");
  });

  it("rejects malformed platform IP values", () => {
    const headers = new Headers({
      "x-nf-client-connection-ip": "not-an-ip",
      "x-forwarded-for": "203.0.113.24",
    });

    expect(getTrustedClientIp(headers)).toBe("unknown");
  });
});
