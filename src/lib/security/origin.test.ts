import { describe, expect, it } from "vitest";
import { hasValidOrigin } from "./origin";

describe("hasValidOrigin", () => {
  it("accepts a matching same-origin browser request", () => {
    const headers = new Headers({
      origin: "https://ilya-work.vercel.app",
      host: "ilya-work.vercel.app",
      "x-forwarded-proto": "https",
    });

    expect(hasValidOrigin(headers)).toBe(true);
  });

  it("rejects requests without an Origin header", () => {
    const headers = new Headers({ host: "ilya-work.vercel.app" });

    expect(hasValidOrigin(headers)).toBe(false);
  });

  it("rejects requests without a host header", () => {
    const headers = new Headers({ origin: "https://ilya-work.vercel.app" });

    expect(hasValidOrigin(headers)).toBe(false);
  });

  it("rejects cross-origin requests", () => {
    const headers = new Headers({
      origin: "https://attacker.example",
      host: "ilya-work.vercel.app",
    });

    expect(hasValidOrigin(headers)).toBe(false);
  });

  it("rejects malformed origins", () => {
    const headers = new Headers({
      origin: "not-a-valid-origin",
      host: "ilya-work.vercel.app",
    });

    expect(hasValidOrigin(headers)).toBe(false);
  });

  it("uses the forwarded host supplied by the deployment platform", () => {
    const headers = new Headers({
      origin: "https://preview.example",
      host: "internal-container:3000",
      "x-forwarded-host": "preview.example",
      "x-forwarded-proto": "https",
    });

    expect(hasValidOrigin(headers)).toBe(true);
  });

  it("rejects a mismatched forwarded protocol", () => {
    const headers = new Headers({
      origin: "http://ilya-work.vercel.app",
      host: "ilya-work.vercel.app",
      "x-forwarded-proto": "https",
    });

    expect(hasValidOrigin(headers)).toBe(false);
  });
});
