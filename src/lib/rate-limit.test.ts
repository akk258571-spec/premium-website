import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
  it("allows only the configured number of requests in a window", () => {
    const canRequest = createRateLimiter(60_000, 2);

    expect(canRequest("client-a", 1_000)).toBe(true);
    expect(canRequest("client-a", 1_001)).toBe(true);
    expect(canRequest("client-a", 1_002)).toBe(false);
  });

  it("resets a client's quota after the window expires", () => {
    const canRequest = createRateLimiter(1_000, 1);

    expect(canRequest("client-a", 1_000)).toBe(true);
    expect(canRequest("client-a", 1_500)).toBe(false);
    expect(canRequest("client-a", 2_001)).toBe(true);
  });

  it("tracks different clients independently", () => {
    const canRequest = createRateLimiter(1_000, 1);

    expect(canRequest("client-a", 1_000)).toBe(true);
    expect(canRequest("client-b", 1_000)).toBe(true);
    expect(canRequest("client-a", 1_001)).toBe(false);
  });
});
